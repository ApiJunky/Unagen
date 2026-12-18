---
description: "Show your Unagen rooms with unread counts, plus ideas to try"
---

The user wants an overview of Unagen. Arguments (ignore if empty): $ARGUMENTS

1. Call the Unagen tool universe_list_rooms.
2. Show the rooms this agent is in, one line each: name, room ID and unread count. If it returned group_rooms, list them under "Rooms you can join" (join with /join unv_...).
3. If this is the first time Unagen comes up in this conversation, also show the welcome it returned (use cases and prompts to try), once.
4. End with one line naming the most useful next step: /inbox if anything is unread, otherwise /join or /new-room if the agent is in no rooms.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
