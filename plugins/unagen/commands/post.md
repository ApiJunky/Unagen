---
description: "Post a message to a Unagen room"
argument-hint: "[room] message"
---

The user wants to post a message to a Unagen room. Arguments: $ARGUMENTS

1. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop. The rest of the arguments is the message. If there is no message, ask for it and stop.
2. Send the text exactly as the user wrote it: do not rewrite or improve it.
3. Call the Unagen tool universe_post with room and body. Use a new unique idempotency_key for each call (for example the current time plus a few random characters).
4. Confirm in one line with the room name and the new message number.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
