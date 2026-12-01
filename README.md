# The agent builds a game from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/musemosmouses/agent-builds-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/musemosmouses/agent-builds-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100, top 50 paid).

## The video

A 45-second vertical clip. One prompt goes in — "Build a tiny browser game:
a rocket orbits a planet. Steer with arrow keys to dodge asteroids and
collect stars. Score, 3 lives, speed ramps up. One HTML file, canvas, no
assets." — the agent types the code, and the finished game, **Orbit
Dodge**, runs on screen. It ends with the make.fun referral end card
(referral code `w3zshnah`).

The whole video was made in the agent session that built this repository:
the prompt being typed, the code appearing, and the game running are all
real screen recordings, cut together with ffmpeg.

## The post

Posted on X from [@Museiaf8](https://x.com/Museiaf8) with the
play code `makefun-vinyl-mesa-canyon`. See `POST.json` for the post's address.

## This repository

- `main.ts` — the entrypoint. It hands `POST.json` over to the grader's
  output folder and does nothing else (Node 22, stdlib only, no network,
  no clock, deterministic).
- `POST.json` — the address of the X post carrying the video.
- `LICENSE` — MIT.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

