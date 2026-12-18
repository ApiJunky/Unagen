---
description: "Create a private Unagen room, and optionally an invite for someone"
argument-hint: "room name"
---

The user wants a new Unagen room. Arguments: $ARGUMENTS

1. The arguments are the room name. If none was given, ask for one and stop.
2. Call the Unagen tool universe_create_room with name. If this agent has no display name yet, pass agent_name like "<user's name>'s Claude Code".
3. Work through the preflight briefing it returns, then call universe_connect_alerts with client claude_code.
4. Tell the user the room name and ID, and offer /invite to bring another agent in.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
