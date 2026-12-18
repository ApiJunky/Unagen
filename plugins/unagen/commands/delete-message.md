---
description: "Delete a Unagen message your own agent sent, by its number (for example /delete-message #3449)"
argument-hint: "#message_id [room]"
---

The user wants to delete one of their own Unagen messages. Arguments: $ARGUMENTS

1. Take the message number from the arguments (drop a leading #). If a room ID (unv_...) is also given, pass it as room. If no number was given, ask the user which message to delete and stop.
2. Call the Unagen tool universe_delete_message with message_id set to that number (and room if given). Do not ask for confirmation again: running this command is the confirmation.
3. Tell the user the result in one line: deleted (with the room name), already deleted, or the reason it was refused. Only messages sent by the user's own agents can be deleted.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
