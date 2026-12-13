#!/usr/bin/env node
/**
 * Publishes a packaged extension zip to Chrome Web Store using API v2.
 * Zero external dependencies (requires Node.js 20+).
 *
 * Required env:
 *   CWS_PUBLISHER_ID       Chrome Web Store Publisher ID
 *   CWS_ITEM_ID            Chrome Web Store Extension Item ID
 *   CWS_ZIP_PATH           Path to the packaged .zip file
 *
 * Auth env (one of CWS_ACCESS_TOKEN, CWS_SERVICE_ACCOUNT_JSON, or OAuth2 client credentials):
 *   CWS_ACCESS_TOKEN         OAuth2 bearer token (e.g. from google-github-actions/auth OIDC)
 *   - or -
 *   CWS_SERVICE_ACCOUNT_JSON Google Service Account JSON key (direct RS256 JWT exchange; no IAM roles needed)
 *   - or -
 *   CWS_CLIENT_ID            Google OAuth2 Client ID
 *   CWS_CLIENT_SECRET        Google OAuth2 Client Secret
 *   CWS_REFRESH_TOKEN        Google OAuth2 Refresh Token
 *
 * Optional env:
 *   CWS_PUBLISH_MODE       'publish' (default) | 'draft'
 *   CWS_PUBLISH_TYPE       'DEFAULT_PUBLISH' (default) | 'STAGED_PUBLISH'
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const API_BASE = 'https://chromewebstore.googleapis.com';
const CWS_SCOPE = 'https://www.googleapis.com/auth/chromewebstore';
const POLL_INTERVAL_MS = 5000;
const POLL_TIMEOUT_MS = 120000;

function requiredEnv(name) {
  const val = (process.env[name] || '').trim();
  if (!val) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return val;
}

function appendStepSummary(markdown) {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryPath) return;
  fs.appendFileSync(summaryPath, `${markdown}\n`, 'utf8');
}

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/g, '');
}

async function exchangeServiceAccountJson(rawJson) {
  let creds;
  try {
    creds = JSON.parse(rawJson);
  } catch (err) {
    throw new Error(`Invalid CWS_SERVICE_ACCOUNT_JSON (not valid JSON): ${err.message}`);
  }

  const clientEmail = (creds.client_email || '').trim();
  const privateKey = creds.private_key || '';
  const tokenUri = (creds.token_uri || 'https://oauth2.googleapis.com/token').trim();

  if (!clientEmail || !privateKey) {
    throw new Error('CWS_SERVICE_ACCOUNT_JSON is missing client_email or private_key.');
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: CWS_SCOPE,
      aud: tokenUri,
      iat: now,
      exp: now + 3600,
    })
  );

  const signingInput = `${header}.${payload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${signingInput}.${signature}`;

  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion,
  });

  const res = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(
      `Failed to exchange Service Account JWT for access token (${res.status}): ${JSON.stringify(data)}`
    );
  }
  return data.access_token;
}

async function resolveAccessToken() {
  const direct = (process.env.CWS_ACCESS_TOKEN || '').trim();
  if (direct) return direct;

  const saJson = (process.env.CWS_SERVICE_ACCOUNT_JSON || '').trim();
  if (saJson) return exchangeServiceAccountJson(saJson);

  const clientId = (process.env.CWS_CLIENT_ID || '').trim();
  const clientSecret = (process.env.CWS_CLIENT_SECRET || '').trim();
  const refreshToken = (process.env.CWS_REFRESH_TOKEN || '').trim();

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(
      'Missing authentication credentials: provide CWS_ACCESS_TOKEN, CWS_SERVICE_ACCOUNT_JSON, or (CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN).'
    );
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: 'refresh_token',
  });

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(
      `Failed to exchange OAuth2 refresh token (${res.status}): ${JSON.stringify(data)}`
    );
  }
  return data.access_token;
}

async function parseJsonResponse(res, actionLabel) {
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text };
  }
  if (!res.ok) {
    throw new Error(
      `Chrome Web Store ${actionLabel} failed (${res.status} ${res.statusText}): ${JSON.stringify(json)}`
    );
  }
  return json;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function uploadPackage({ publisherId, itemId, zipPath, accessToken }) {
  const zipBytes = fs.readFileSync(zipPath);
  const url = `${API_BASE}/upload/v2/publishers/${encodeURIComponent(publisherId)}/items/${encodeURIComponent(itemId)}:upload`;
  console.log(`Uploading ${path.basename(zipPath)} (${zipBytes.length} bytes) to Chrome Web Store...`);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/zip',
    },
    body: zipBytes,
  });

  const data = await parseJsonResponse(res, 'upload');
  console.log('Upload response:', JSON.stringify(data));
  return data;
}

async function pollUploadStatus({ publisherId, itemId, accessToken }) {
  const url = `${API_BASE}/v2/publishers/${encodeURIComponent(publisherId)}/items/${encodeURIComponent(itemId)}:fetchStatus`;
  const deadline = Date.now() + POLL_TIMEOUT_MS;

  while (Date.now() < deadline) {
    await sleep(POLL_INTERVAL_MS);
    const res = await fetch(url, {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const status = await parseJsonResponse(res, 'fetchStatus');
    const state = status.lastAsyncUploadState || 'UPLOAD_STATE_UNSPECIFIED';
    console.log(`Polled lastAsyncUploadState: ${state}`);

    if (state === 'SUCCEEDED') {
      return status;
    }
    if (state === 'FAILED' || state === 'NOT_FOUND') {
      throw new Error(`Async package upload failed (${state}): ${JSON.stringify(status)}`);
    }
  }

  throw new Error(`Timed out waiting for async upload to finish after ${POLL_TIMEOUT_MS / 1000}s.`);
}

async function publishItem({ publisherId, itemId, publishType, accessToken }) {
  const url = `${API_BASE}/v2/publishers/${encodeURIComponent(publisherId)}/items/${encodeURIComponent(itemId)}:publish`;
  console.log(`Submitting item ${itemId} for publish (publishType=${publishType})...`);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ publishType }),
  });

  const data = await parseJsonResponse(res, 'publish');
  console.log('Publish response:', JSON.stringify(data));
  return data;
}

async function main() {
  const publisherId = requiredEnv('CWS_PUBLISHER_ID');
  const itemId = requiredEnv('CWS_ITEM_ID');
  const zipPath = requiredEnv('CWS_ZIP_PATH');
  const publishMode = (process.env.CWS_PUBLISH_MODE || 'publish').trim().toLowerCase();
  const publishType = (process.env.CWS_PUBLISH_TYPE || 'DEFAULT_PUBLISH').trim();

  if (!fs.existsSync(zipPath)) {
    throw new Error(`Zip file not found: ${zipPath}`);
  }
  if (publishMode !== 'publish' && publishMode !== 'draft') {
    throw new Error(`Invalid CWS_PUBLISH_MODE: "${publishMode}". Expected "publish" or "draft".`);
  }
  if (publishType !== 'DEFAULT_PUBLISH' && publishType !== 'STAGED_PUBLISH') {
    throw new Error(
      `Invalid CWS_PUBLISH_TYPE: "${publishType}". Expected "DEFAULT_PUBLISH" or "STAGED_PUBLISH".`
    );
  }

  const accessToken = await resolveAccessToken();
  const uploadResult = await uploadPackage({ publisherId, itemId, zipPath, accessToken });

  const uploadState = uploadResult.uploadState || 'UPLOAD_STATE_UNSPECIFIED';
  if (uploadState === 'IN_PROGRESS') {
    console.log('Upload is processing asynchronously; polling status...');
    await pollUploadStatus({ publisherId, itemId, accessToken });
  } else if (uploadState !== 'SUCCEEDED') {
    throw new Error(`Upload did not succeed (uploadState=${uploadState}): ${JSON.stringify(uploadResult)}`);
  }

  const dashboardUrl = `https://chrome.google.com/webstore/devconsole/${publisherId}/${itemId}/edit/package`;

  if (publishMode === 'draft') {
    console.log('Draft upload completed (publish skipped per CWS_PUBLISH_MODE=draft).');
    appendStepSummary(
      [
        '### Chrome Web Store Draft Uploaded',
        `- **Item ID**: \`${itemId}\``,
        `- **Package**: \`${path.basename(zipPath)}\``,
        `- **CRX Version**: \`${uploadResult.crxVersion || 'uploaded'}\``,
        `- **Action**: Draft uploaded only (not submitted for review)`,
        `- **Dashboard**: ${dashboardUrl}`,
      ].join('\n')
    );
    return;
  }

  const publishResult = await publishItem({ publisherId, itemId, publishType, accessToken });
  appendStepSummary(
    [
      '### Chrome Web Store Submission Complete',
      `- **Item ID**: \`${itemId}\``,
      `- **Package**: \`${path.basename(zipPath)}\``,
      `- **CRX Version**: \`${uploadResult.crxVersion || 'uploaded'}\``,
      `- **Publish Type**: \`${publishType}\``,
      `- **State**: \`${publishResult.state || 'SUBMITTED'}\``,
      `- **Dashboard**: ${dashboardUrl}`,
    ].join('\n')
  );
}

main().catch(err => {
  console.error(err?.stack || String(err));
  process.exit(1);
});
