# claude-code-parallel-lanes

How I ran nine Claude Code agents on one 3D web game at the same time, and what broke.

[English](#english) | [繁體中文](#繁體中文)

---

# English

## The setup

I wanted a stylised 3D game: first a 90-second rooftop rhythm run, then a small open-world street district in a fictional Taiwanese city (walk, sprint, climb, skateboard, change outfits, errands, townspeople). Stack: Vite, TypeScript, three.js 0.187, Rapier physics, VRM characters.

I'm one person. So the team was Claude Code:

- **Run game:** 4 lanes (play, world, hero, ui)
- **Open world:** 9 lanes (core, district, people, hud, gear, plus four helpers that split off the biggest folders halfway through)
- Plus QA lanes that only played the build and filed bugs

This repo is the method, not the game. The game code is private. Everything here is from the actual plan files and lane reports.

## The five rules that made it work

### 1. Every file has exactly one owner

The plan has a table. Each lane owns a set of paths, and nobody else edits them. Ever.

| Lane | Owns | Port |
|---|---|---|
| core | `src/open/contract.ts`, `src/open/main.ts`, `src/open/core/**` | 4880 (integration) |
| district | `src/open/district/**` | 4881 |
| people | `src/open/people/**` | 4882 |
| … | … | … |

Two agents editing the same file is where parallel work dies. The ownership table is what lets nine of them commit to one branch.

### 2. One contract file, one editor

All the interfaces between lanes live in one file (`contract.ts`). Only the integration lane can edit it. If anyone else needs a change, they don't touch it, they ask.

Template: [`templates/contract.example.ts`](templates/contract.example.ts)

### 3. Ask through a log, answer in the same line

`requests.md` is append-only. One line per request, prefixed with who's asking and who it's for. The owner answers by editing that same line: `→ done` or `→ no, because …`.

Real example, shortened:

> `[open][gear→district] breakables: please mark every breakable prop with userData.breakable = { id, kind, colors } and register its collider…` → **done (district):** crates, bottles, A-frame signs, plant pots; loose cans and the basketball are dynamic bodies.

It doubles as a full record of every decision made between agents, which is gold when you come back a week later.

Template: [`templates/requests.md`](templates/requests.md)

### 4. Stub in 15 minutes, then never break it

Each lane must export a working stub of its contract function within its first 15 minutes (20 for the open world): grey boxes, a capsule, plain DOM. The integration lane wires the whole game with stubs right away, so from minute 15 everyone sees their work inside the real game, not in isolation.

After that, every save has to keep the stub working, because the integration server imports it live.

### 5. Look at your own work before you say "done"

Every lane runs its own dev server on its own port and screenshots its own page at 1920×1080 and 1280×800 with a small Playwright script. The rule is: open the PNGs and judge them honestly. Look for clipping, floating, z-fighting, cut-off text.

And when a lane stops, it writes `docs/lanes/<lane>.md`: what's done, how to see it, what's still weak, the next 3 things.

Template: [`templates/lane-handoff.md`](templates/lane-handoff.md)

## Git rules every lane follows

- Commit often, only your own paths, staged by exact path
- Never push, stash, reset, restore, rebase, amend or switch branches
- If the git index is locked, another agent is committing: wait a few seconds and retry
- Never stop a dev server you didn't start

## What broke anyway

Honest list, straight from the QA reports:

- **Shared GPU lies to you.** With every lane's browser open on one laptop GPU, one real-keyboard QA tour measured 21–80 fps, median around 44, and the adaptive resolution dropped to 0.75 and stayed there. That's a test-setup number, not the game's real performance. Measure alone.
- **Only real input finds camera bugs.** A QA lane walking with real keys found the camera pressed flat against the arcade glass, and the court's chain-link fence blocking the view.
- **Lanes can't see each other's physics.** Two bus-stop seats were placed inside another lane's climb colliders. Nobody noticed until a QA lane tried to sit down.
- **Speed is a design problem too.** Cold boot to the title screen took about 9–10 seconds. Nine fast lanes produced a lot of content; nobody owned load time.
- **Borrowed animations show.** The ladder climb reused a generic climb-up clip, so it starts with a visible leap.

What I'd change next time: give one lane ownership of performance and load time from the start, and run a real-input QA lane from the first playable, not at the end.

## Taste goes in the plan

Agents default to safe and generic. So the plan lists what I reject on sight, from earlier feedback rounds: pastel and low contrast, chibi faces, flat 2D where 3D is expected, web-form UI in a game, any face nobody has checked at full size. The bar: *cool enough that a 15-year-old would play it in front of friends.*

Writing this down once saved more back-and-forth than anything else.

## Timeline in the plan (run game)

- +15 min: every stub works, whole flow runs with stubs
- +75 min: lanes feature-complete
- +90 min: integrated build plays from title to results, by hand and with `?auto=1`
- Then one art-direction review of the live build, one fix round

## Templates

- [`templates/PLAN.template.md`](templates/PLAN.template.md) — the plan skeleton every lane reads first
- [`templates/contract.example.ts`](templates/contract.example.ts) — a minimal contract file
- [`templates/requests.md`](templates/requests.md) — the request log
- [`templates/lane-handoff.md`](templates/lane-handoff.md) — what a lane writes when it stops

---

# 繁體中文

我一個人，用 Claude Code 同時開 9 條 lane，做出一個 three.js 的 3D 開放世界遊戲。這個 repo 是方法，不是遊戲本身（遊戲程式碼是私有的）。

**讓它能動的五條規則：**

1. **每個檔案只有一個主人。**計畫裡有一張表，誰擁有哪些路徑，別人一律不准改。這樣九個 agent 才能同時往同一個分支 commit。
2. **介面只寫在一個合約檔，只有整合 lane 能改。**其他人要改就提出請求。
3. **用 `requests.md` 溝通。**一行一個請求，主人在同一行回覆「→ done」或「→ no, because」。它同時也是 agent 之間所有決定的完整紀錄。
4. **15 分鐘內交出能動的空殼。**整合 lane 馬上把整個遊戲串起來，大家從第 15 分鐘起就能在真的遊戲裡看到自己的成果。
5. **說「做完了」之前，先截圖看自己的成果。**每條 lane 停下來時都要寫交接：做了什麼、怎麼看、哪裡還弱、下一步三件事。

**還是壞掉的地方：**共用一張筆電 GPU 測出來的 fps 不準（中位數約 44）；鏡頭卡牆要靠真的用鍵盤走一遍的 QA 才抓得到；不同 lane 看不到彼此的碰撞體，椅子被放進別人的牆裡；冷啟動要 9–10 秒，因為沒有人負責載入速度。

**下次會改的：**一開始就指定一條 lane 負責效能，第一個可玩版本出來就開始真人輸入 QA。

---

Made by [Terry (Chi-Yu Chen)](https://github.com/XingCEO), New Taipei, Taiwan. MIT licensed.
