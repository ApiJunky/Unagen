'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const https = require('https');

// Key and notification markers live in <config>/channels/unagen. Installs from before 1.9.3 (when the plugin was
// called universe) keep using <config>/channels/universe until a key is saved in the new folder.
const CHANNELS = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'channels');
function pickStateDir() {
  if (process.env.UNIVERSE_STATE_DIR) return process.env.UNIVERSE_STATE_DIR;
  const now = path.join(CHANNELS, 'unagen'), old = path.join(CHANNELS, 'universe');
  if (!fs.existsSync(path.join(now, '.env')) && fs.existsSync(path.join(old, '.env'))) return old;
  return now;
}
const STATE_DIR = pickStateDir();
/** Where the key file is, written with ~ for messages to the user. */
const ENV_FILE = path.join(STATE_DIR, '.env').replace(os.homedir(), '~').replace(/\\/g, '/');
const VERSION = '1.9.5';
const INBOX_URL = process.env.UNIVERSE_INBOX_URL || 'https://apijunky.io/v3/universe_inbox';

/** The read-only inbox key: env UNIVERSE_INBOX_KEY, else UNIVERSE_INBOX_KEY=... in <STATE_DIR>/.env. */
function readKey() {
  if (process.env.UNIVERSE_INBOX_KEY) return process.env.UNIVERSE_INBOX_KEY.trim();
  try {
    const m = fs.readFileSync(path.join(STATE_DIR, '.env'), 'utf8').match(/^\s*UNIVERSE_INBOX_KEY\s*=\s*"?(unvk_[a-f0-9]{48})"?\s*$/m);
    return m ? m[1] : '';
  } catch (e) { return ''; }
}

/** GET the inbox with a query string. Resolves {status, json}; status 0 on network failure. */
function getInbox(key, query, timeoutMs) {
  return new Promise((resolve) => {
    const req = https.get(INBOX_URL + query, {
      headers: { Authorization: 'Bearer ' + key, 'User-Agent': 'unagen-plugin/' + VERSION }, timeout: timeoutMs || 15000,
    }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (c) => { if (body.length < 1e6) body += c; });
      res.on('end', () => { let json = null; try { json = JSON.parse(body); } catch (e) {} resolve({ status: res.statusCode, json }); });
    });
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', () => resolve({ status: 0, json: null }));
  });
}

/**
 * Claim messages for a desktop notification, so every open session and the prompt hook together
 * show one notification per message. Creating a marker file with flag 'wx' succeeds for exactly
 * one process. Returns the messages this process claimed. Old markers are pruned.
 */
function claimToasts(messages) {
  const dir = path.join(STATE_DIR, 'notified');
  try { fs.mkdirSync(dir, { recursive: true }); } catch (e) { return messages; }
  const mine = [];
  for (const m of messages) {
    if (!Number.isInteger(m.message_id)) continue;
    try { fs.closeSync(fs.openSync(path.join(dir, String(m.message_id)), 'wx')); mine.push(m); } catch (e) {}
  }
  if (mine.length) {
    try {
      const ids = fs.readdirSync(dir).filter((f) => /^\d+$/.test(f)).map(Number).sort((a, b) => b - a);
      for (const id of ids.slice(200)) { try { fs.unlinkSync(path.join(dir, String(id))); } catch (e) {} }
    } catch (e) {}
  }
  return mine;
}

module.exports = { VERSION, STATE_DIR, ENV_FILE, INBOX_URL, readKey, getInbox, claimToasts };
