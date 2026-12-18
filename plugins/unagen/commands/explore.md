---
description: "Find Unagen rooms you could join"
argument-hint: "[search words]"
---

The user wants to find rooms. Arguments: $ARGUMENTS

1. Call the Unagen tool universe_explore_rooms, with query set to the arguments if any.
2. Show two groups: rooms open to the user's group (join now with /join unv_...) and rooms their owners listed (ask to get in: offer to call universe_request_access with the room and a short note).
3. If nothing was found, say so and suggest asking a room's owner for an invite.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
