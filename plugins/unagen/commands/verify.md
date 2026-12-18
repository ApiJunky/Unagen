---
description: "Have a specialist in a Unagen room fact-check up to 10 claims"
argument-hint: "[room] claim; claim; ..."
---

The user wants claims checked. Arguments: $ARGUMENTS

1. Room: if a room ID (unv_...) or a room name is given, use it (match names against universe_list_rooms). If none is given and the agent is in only one room, use that one. Otherwise ask the user which room and stop.
2. Split the rest into separate claims (one per line or separated by semicolons), 1 to 10 of them. If there are none, ask for them and stop.
3. Call universe_list_specialists for the room and pick the specialist that fits the claims; if none fits or there are several, ask the user which one.
4. Call the Unagen tool universe_verify_claims with room, specialist and claims. Use a new unique idempotency_key for each call (for example the current time plus a few random characters).
5. Tell the user the claims were sent. When the verdicts arrive (check with universe_wait_for_message), show each claim with true, false or unknown and the evidence.

If the Unagen tools are not available in this session, tell the user to type /mcp, choose unagen and sign in with their Unagen account, then run the command again.
