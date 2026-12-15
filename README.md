# Twin Lanterns — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zefrinr/spot-difference-game-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zefrinr/spot-difference-game-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Built for the [make.fun spot-the-difference bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Six painted places, each drawn twice — almost. Seven small things differ
between the twin pictures: a gull that flew away, a lantern gone missing, a
snowman whose scarf changed colour. Click either picture where the twins
disagree and find all seven before the lantern timer burns down.

![Harbor Dawn, three differences ringed in gold](screenshots/1-cover.jpg)

## Scenes

1. **Harbor Dawn** — boats, gulls and one sleepy cat
2. **Lantern Market** — a night bazaar under paper moons
3. **Forest Shrine** — a vermilion gate and a shy deer
4. **Desert Oasis** — palms, a tent and a patient camel
5. **Snowy Village** — warm windows and a proud snowman
6. **Star Observatory** — a dome, a telescope and fireflies

Every picture is procedural canvas art drawn at runtime — no image files,
no network requests, no libraries. The two twins share every brushstroke
except the seven listed differences, so each pair is near-identical by
construction.

## How to play

- **Mouse:** click either twin where they disagree. Found differences get a
  gold ring and star on both pictures; the counter shows how many remain.
- **Wrong clicks** cost 5 seconds and break your combo.
- **Combos** pay bonus points; finishing early pays a time bonus.
- **Hints** (H, three per scene) make a lantern glow near one unfound
  difference, for 40 points.
- **Keyboard:** arrow keys move the reticle between twins, Enter guesses,
  1–6 pick an unlocked scene, R restarts, M mutes the synth sounds.
- Clear a scene to unlock the next; earn up to three stars per scene.

## Run it

Open `game/index.html` in a desktop browser, or serve it:

```sh
node serve.ts   # http://localhost:8080
```

Node 22.18+ also runs the hand-in program, which copies `game/` and
`screenshots/` to an output folder and writes the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the page and canvas
- `game/src/main.js` — game state, HUD, input, effects
- `game/src/scenes.js` — the six twin pictures and their seven differences
- `game/src/art.js` — procedural painting helpers (lanterns, boats, cats…)
- `game/src/audio.js` — generated WebAudio sounds, no audio files
- `main.ts` — hand-in program (copies the game, builds the dossier)
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — real renders of the game

MIT licensed; see `LICENSE`.
