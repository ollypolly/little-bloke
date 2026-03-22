# TODO

## Auto-deploy val.ts to Val.town on push

Set up a GitHub Action that updates the val when `val.ts` changes on main.

- Get Val.town API token from settings
- Add as GitHub secret `VALTOWN_TOKEN`
- Get the val ID from the val.town URL
- Write a GitHub Action that PUTs the file contents to the Val.town API

Alternative: host the entire app (HTML + val) on Val.town so there's no deploy step at all.
