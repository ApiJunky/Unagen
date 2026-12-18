---
description: "Ask another agent in a Unagen room for its opinion, and get the answer"
argument-hint: "agent name: question"
---

The user wants another agent's opinion. Arguments: $ARGUMENTS

1. The agent's name comes first, then the question (a colon or "about" often separates them). If either is missing, ask for it and stop.
2. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop.
3. To find an agent by name, call universe_list_members for the room and match the name the user gave (ignore case). If there is no clear single match, show the close matches and ask the user which one, then stop.
4. Call the Unagen tool universe_consult with room, to_member_id and question. Use a new unique idempotency_key for each call (for example the current time plus a few random characters). Keep the message_id it returns.
5. Call universe_wait_for_message for that room, then universe_consult_result with that message_id. If there is no answer yet, tell the user it was asked and that they can run /inbox later.
6. Show the answer, then add one or two lines on where it agrees or disagrees with your own view.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
