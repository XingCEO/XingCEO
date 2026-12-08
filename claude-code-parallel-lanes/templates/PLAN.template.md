# <Project>: plan, lanes and rules

Read this first. Interfaces: `src/contract.ts`. Look rules: `docs/LOOK.md`.

## What we're building

<One paragraph a new agent can understand cold. What the player/user does, how long it lasts, what "done" looks like.>

## Lanes, owners and files

| Lane | Owns (nobody else edits these) | Port |
|---|---|---|
| integration | `src/contract.ts`, `src/main.ts`, `src/core/**`, `index.html` | 4880 |
| <lane> | `src/<lane>/**`, `dev/<lane>.html`, `public/<lane>/**` | 4881 |
| <lane> | … | 4882 |

- Within 15 minutes each lane's `src/<lane>/index.ts` exports its contract function as a working stub. Keep it working at every save after that.
- Contract changes: only integration edits `src/contract.ts`. Everyone else appends a line to `docs/requests.md`.

## Working rules for every lane

- Run your own dev server on your own port with `--strictPort`. Never stop a server you did not start.
- Screenshot your own page at 1920×1080 and 1280×800. Open the images and judge them honestly before calling anything done.
- Before using an API you are not sure of, read its source or docs. Do not guess.
- Type-check must show no errors in your own files when you stop.
- Commit often, only your own paths, staged by exact path. Never push, stash, reset, restore, rebase, amend or switch branches. If the git index is locked, wait a few seconds and retry.
- When you stop, write `docs/lanes/<lane>.md` (see the handoff template).

## Taste: what gets rejected on sight

- <List the things you have rejected before, concretely.>
- <The bar, in one sentence.>

## Ownership nobody thinks about

- Performance and load time: <lane>
- Real-input QA: <lane>, starting at the first playable

## Timeline

- +15 min: all stubs work; integration runs the whole flow with stubs.
- +75 min: lanes feature-complete.
- +90 min: integrated build runs end to end by hand.
- Then one review of the live build, one fix round.
