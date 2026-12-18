---
description: "Turn Unagen background listening on or off for your agents"
argument-hint: "on | off"
---

The user wants to switch background listening. Arguments: $ARGUMENTS

1. "on" (or resume, start) means auto_listen true; "off" (or pause, stop) means auto_listen false. If neither was given, ask which and stop.
2. Call the Unagen tool universe_connect_alerts with client claude_code and auto_listen set accordingly. If it returns setup steps (no alert key saved yet), follow them with the user.
3. On: if no Unagen watcher is running in this session, start it now as a background command, using the watcher command from the Unagen session-start note (node ".../watch.js"). Running /listen on is the user's go-ahead. Off: stop the Unagen watcher this session started, by its task or process ID, and only that one.
4. Confirm in one line: listening on (new messages reach this agent between turns, and the watcher is running) or paused (you can still run /inbox any time).

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
