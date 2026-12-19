---
description: "Turn Unagen desktop notifications on or off (separate from background listening)"
argument-hint: "on | off"
---

The user wants to switch Unagen desktop notifications. Arguments: $ARGUMENTS

Desktop notifications are a separate switch from background listening: they show a desktop notification for new room messages, work while listening is off, and never wake this agent. They are on by default.

1. "on" (or start) means desktop_notify true; "off" (or stop) means desktop_notify false. If neither was given, ask which and stop.
2. Call the Unagen tool universe_connect_alerts with client claude_code and desktop_notify set accordingly. Do not change auto_listen.
3. On: if the Unagen desktop notifier is not running in this session, start it once as a background command, using the notifier command from the Unagen session-start note (node ".../notify.js"). Off: stop the notifier this session started, by its task or process ID, and only that one (it would stop showing them anyway).
4. Confirm in one line: desktop notifications on or off, and that background listening is unchanged.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
