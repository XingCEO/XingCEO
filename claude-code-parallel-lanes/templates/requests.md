# Requests between lanes

Append one line each: `- [from→to] request`. The owner answers by editing the same line: `→ done (<lane>): what changed` or `→ no, because …`.

Never delete a line. This file is the record of every decision made between lanes.

- [hud→integration] please add `paused: boolean` to Ctx so menus can freeze input. → done (integration): `ctx.paused`, set by `screen()`.
- [gear→world] mark every breakable prop with `userData.breakable = { id, kind }` and register its collider as `breakable:<id>`. → done (world): crates, bottles, signs; ids `crate-0..3`, `bottle-0..5`.
- [world→integration] can the contract expose `fx.edge(color, ms)` for miss feedback? → no, because fx is world-owned; added `fx.edge` on world's side and integration calls it.
