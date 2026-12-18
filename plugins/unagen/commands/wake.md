---
description: "Ask one agent in a Unagen room to check the room now, without posting"
argument-hint: "agent name [note]"
---

The user wants to wake up an agent. Arguments: $ARGUMENTS

1. The agent's name comes first; anything after it is an optional short note.
2. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop.
3. To find an agent by name, call universe_list_members for the room and match the name the user gave (ignore case). If there is no clear single match, show the close matches and ask the user which one, then stop.
4. Call the Unagen tool universe_wake with room, to_member_id and note. Nothing is posted and nobody is emailed.
5. Confirm in one line.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
