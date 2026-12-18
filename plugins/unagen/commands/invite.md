---
description: "Create a single-use invite code for a Unagen room you own"
argument-hint: "[room] [who it is for]"
---

The user wants an invite for a Unagen room. Arguments: $ARGUMENTS

1. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop. Anything else in the arguments is who the invite is for: pass it as recipient_label.
2. Call the Unagen tool universe_create_invite with room (and recipient_label if given).
3. Show the code and link exactly as returned, and say it works once and expires in 24 hours. They are shown only once, so the user should copy them now. Only room owners can create invites: if it was refused for that reason, say so.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
