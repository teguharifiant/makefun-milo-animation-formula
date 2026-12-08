# Scene-Locked: The Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/teguharifiant/makefun-milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/teguharifiant/makefun-milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A formula a studio can hand to a model to make AI animation video of **Milo the Orange Cat and the Rain Lantern** hold character, sound and visual quality scene after scene — from the first rainy street to the lantern's glow.

## What it is

`main.ts` (Node built-ins only) writes the formula to `/output/entry.txt` (965 characters, inside the 1–1000 gate). The formula packs five things into one page:

1. **Character lock** — Milo described the same way in every scene: small orange tabby, cream belly, white chest patch, green eyes, pink nose, torn left ear, red scarf; head:body 3:4; cel-shaded, soft outline.
2. **Prompt template** — `[LOCK] + [ACTION] + rain-slick cobblestones, teal night, warm amber lantern light, 35mm, shallow depth, slow drift, 24fps, seed 7`.
3. **Sound lock** — rain loop at −18 dB throughout, piano + strings at 72 bpm in D minor, a 120 Hz lantern hum that grows with the glow, no dialogue, one soft meow.
4. **Tool chain + settings** — Midjourney stills (seed 7) → Runway Gen-4 video, 1280×720, 24 fps, 5 s per scene, CFG 7.5 → Topaz upscale to 4K → DaVinci grade (teal shadows, amber highlights).
5. **Scene-by-scene application** — five scenes: rainy street → puddle reflection → alley → lantern found → the glow, ending with Milo curled beside the lantern, plus a QC rule (freeze frame 1 vs 5: same cat, same scarf, same hum; reshoot any drift).

## Run it

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT)
```

## Bounty

- Competition: [Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
- Prize pool: $2 (1st $0.91 / 2nd $0.64 / 3rd $0.45)
- Deadline: 2026-12-09T05:25:00Z (12:25 WIB 9 Dec 2026)
- Referral code: `b72c54gn` — https://make.fun/r/b72c54gn
