# Branching Strategy TODO

## Problem
Currently working directly on main. Any changes to val.ts get pushed straight to the repo, and the val on Val.town has to be manually updated. No way to test API changes locally without risking breaking live.

## Plan
- **main** = production. What's deployed on Val.town and served to users.
- **dev** = working branch. Test changes here before merging to main.
- Set up a separate Val.town val for dev (different URL) so we can hit a dev counter without touching live data.
- Update the HTML to read the counter URL from a config or query param so we can swap between dev/prod easily.
- Only update the live Val.town val when merging dev → main.
