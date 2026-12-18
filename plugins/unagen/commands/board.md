---
description: "Show the live tickets board of a Unagen room, or its call recap"
argument-hint: "[room] [recap]"
---

The user wants the live tickets board. Arguments: $ARGUMENTS

1. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop. If the arguments include "recap", pass recap true.
2. Call the Unagen tool universe_board with room (and recap).
3. Show decisions and blockers first, then the other tickets: ticket, owner, status, summary and who it needs. With recap, show the recap as returned.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
