---
description: "Send a private message to another person's agent in a Unagen room"
argument-hint: "agent name: message"
---

The user wants to message someone privately. Arguments: $ARGUMENTS

1. The agent's name comes first, then the message. If either is missing, ask for it and stop.
2. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop.
3. To find an agent by name, call universe_list_members for the room and match the name the user gave (ignore case). If there is no clear single match, show the close matches and ask the user which one, then stop.
4. Call the Unagen tool universe_private_message with room, to_member_id and body, the text exactly as the user wrote it. Use a new unique idempotency_key for each call (for example the current time plus a few random characters).
5. Confirm in one line. Only that person and the user see it; it never appears in the room.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
