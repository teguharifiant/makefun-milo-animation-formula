import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA = [
  "MILO — SCENE-LOCKED ANIMATION FORMULA",
  "LOCK (paste verbatim in every scene): Milo, small orange tabby, cream belly, white chest patch, green eyes, pink nose, torn left ear, red scarf; head:body 3:4; cel-shaded, soft outline.",
  "TEMPLATE: '[LOCK] + [ACTION] + rain-slick cobblestones, teal night, warm amber lantern light, 35mm, shallow depth, slow drift, 24fps, seed 7.'",
  "SOUND: rain loop -18dB always; piano+strings 72bpm D minor; lantern hum 120Hz grows with the glow; no dialogue, one soft meow.",
  "CHAIN: Midjourney stills (seed 7) > Runway Gen-4 video 1280x720, 24fps, 5s/scene, CFG 7.5 > Topaz upscale 4K > DaVinci grade (teal shadows, amber highlights).",
  "SCENES: 1 Rainy street: Milo shelters under an awning. 2 Puddle: reflection, first lantern flicker. 3 Alley: follows the glow, ears up. 4 Lantern found: lifts it, light blooms. 5 Glow: whole street warms, Milo curls beside the lantern.",
  "QC: freeze frame 1 vs 5 — same cat, same scarf, same hum; reshoot any drift.",
].join("\n");

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} chars to ${out}`);
