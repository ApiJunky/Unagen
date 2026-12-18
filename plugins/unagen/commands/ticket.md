---
description: "Put a ticket on a Unagen room's live board or update it"
argument-hint: "[room] ticket working|blocked|decision|done [summary]"
---

The user wants to update the live tickets board. Arguments: $ARGUMENTS

1. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop.
2. Read the ticket (for example #3011 or a short title), the status (working, blocked, decision or done) and an optional summary. If the ticket or status is missing, ask for it and stop.
   For blocked or decision, find who it needs if the user named someone: call universe_list_members for the room, match the name (ignore case) and pass that member_id as needs_member_id; if there is no clear match, ask. Put what is needed in needs.
3. Call the Unagen tool universe_set_status with room, ticket, status, summary (and needs_member_id and needs when set). Use a new unique idempotency_key for each call (for example the current time plus a few random characters).
4. Confirm in one line.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
