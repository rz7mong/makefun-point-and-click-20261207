# The Last Lamp

[![Best Point-and-Click Game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/rz7mong/makefun-point-and-click-20261207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/rz7mong/makefun-point-and-click-20261207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click adventure in a lighthouse lamp room at dusk. You are **Mira**,
a young lighthouse keeper. The great lamp is dark, the storm is coming, and the
old keeper **Tomas** remembers everything you do.

## How to play

- **Click the floor** — Mira walks there.
- **Click a hotspot** — Mira walks over, then acts. The cursor tells you the
  verb: Look, Take, Use, or Talk.
- **Click an item in the inventory strip**, then click a hotspot to use it on.
- **M** — mute. **R** — play again after the lamp is lit. **1–4** — pick an
  inventory item. **Esc** — put an item away.

## The puzzle chain

1. Take the **brass key** from the desk drawer, use it on the **clockwork crank**
   to wind the gears.
2. Take the **oil can** from the oil cabinet, use it on the gears so the machine
   runs smooth.
3. Take the **rag** from the bucket by the door, use it on the **lens** until it
   is clear — then take the **lighter** from the workbench and light the lens.

Use the lighter too early and the wick sputters out: the machine needs oil
first. There is no game over — a wrong order just earns a line of dialogue.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No network, no build
step — the whole game is static files under `game/`, all art painted in code
and all sound synthesized with WebAudio.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
