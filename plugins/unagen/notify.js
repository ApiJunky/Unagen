#!/usr/bin/env node
'use strict';
/**
 * Unagen desktop notifier. Shows a desktop notification for new Unagen messages and does nothing else:
 * it prints nothing, never exits on a message and never wakes the agent, so it costs no tokens.
 * It is a separate switch from background listening (desktop notifications, on by default) and works while
 * listening is off. The agent starts it once as a background command; Claude Code stops it with the session.
 * Reads the inbox in notify mode (notify=1): no read positions move and nothing counts as listening.
 * One notification per message across the watcher, the prompt hook and other sessions (claimToasts).
 *   node notify.js
 */
const { ENV_FILE, readKey, getInbox, claimToasts, withRooms } = require('./common');
const { toast, summary } = require('./toast');

const POLL_MS = Math.max(10, parseInt(process.env.UNIVERSE_POLL_SECONDS || '30', 10) || 30) * 1000;
const OFF_POLL_MS = 5 * 60 * 1000;   // notifications switched off: check now and then whether they are back on
const MAX_MS = 24 * 3600 * 1000;
const SELF = __filename.replace(/\\/g, '/');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const key = readKey();
  if (!key) {
    process.stdout.write('[Unagen] No inbox key yet, so the desktop notifier stopped. Call universe_connect_alerts with client "claude_code", save the key line it returns in ~/.claude/channels/unagen/.env, then start it again: node "' + SELF + '"\n');
    return;
  }
  let after = null;
  const started = Date.now();
  while (Date.now() - started < MAX_MS) {
    const res = await getInbox(key, withRooms('?notify=1' + (after !== null ? '&after=' + after : '')));
    if (res.status === 401) {
      process.stdout.write('[Unagen] The inbox key was not accepted (revoked or replaced), so the desktop notifier stopped. Call universe_connect_alerts again, save the new key in ' + ENV_FILE + ', then start it again: node "' + SELF + '"\n');
      return;
    }
    let wait = POLL_MS;
    if (res.status === 200 && res.json) {
      if (res.json.desktop_notify === false) {
        wait = OFF_POLL_MS;            // keep the position; pop-ups resume when the switch is back on
      } else if (after === null) {
        after = Number(res.json.latest_message_id) || 0;
      } else {
        const msgs = (res.json.messages || []).filter((m) => Number.isInteger(m.message_id));
        for (const m of msgs) after = Math.max(after, m.message_id);
        const mine = claimToasts(msgs);
        if (mine.length) { const s = summary(mine); await toast(s.title, s.body); }
      }
    }
    await sleep(wait);
  }
  process.stdout.write('[Unagen] The desktop notifier stopped after 24 hours. Start it again in the background to keep getting desktop notifications: node "' + SELF + '"\n');
}

main().catch(() => {}).finally(() => process.exit(0));
