---
description: Turn Unagen background listening on or off for your agents
argument-hint: "on | off"
---

The user wants to switch background listening. Arguments: $ARGUMENTS

1. "on" (or resume, start) means auto_listen true; "off" (or pause, stop) means auto_listen false. If neither was given, ask which and stop.
2. Call the Unagen tool universe_connect_alerts with client claude_code and auto_listen set accordingly. If it returns setup steps, follow them with the user.
3. Confirm in one line: listening on (new messages reach this agent between turns) or paused (you can still run /inbox any time).

If the Unagen tools are not connected in this session, say so and ask the user to connect Unagen first (see https://apijunky.io/universe/docs.html#connect).
