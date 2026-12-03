import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Seven-day desk-break plan for office workers: one gentle routine a day,
// five minutes or less, no equipment. Fixed text, fully deterministic:
// no clock, no randomness, no network, no reads outside this repository.
// Safety: every movement is gentle and seated (or standing still holding
// nothing), with slow holds and no force, bounce, or risky position, so an
// ordinary office worker can follow it cold with no supervision.
// Each day covers all four elements: stretch + eye rest + posture + breath.
const PLAN = `Seven-day desk-break plan: 5 min a day, no equipment. Move slowly; never force it; stop if it hurts.
Day 1 9:30, neck and eyes: neck half-circles x4/side; look far away 20 sec x3; sit tall, feet flat; breathe in 4 out 4 x4.
Day 2 10:00, shoulders: shoulder rolls x8 back; arm circles x6 each; look far away 20 sec; shoulders down and back; breathe in 4 out 4 x4.
Day 3 11:00, upper back: seated twist 15 sec/side x2; look far away 20 sec; chin tucks x5; breathe in 4 out 4 x4.
Day 4 9:30, wrists: wrist circles x8 each way; finger spreads x5; look far away 20 sec; sit tall, feet flat; breathe in 4 out 4 x4.
Day 5 10:30, legs: ankle circles x8 each way; calf stretch 15 sec each leg; look far away 20 sec; feet flat; breathe in 4 out 4 x4.
Day 6 10:00, standing reset: arms overhead 10 sec x3; look far away 20 sec; shoulders back, chin level; breathe in 4 out 6 x4.
Day 7 10:00, full reset: neck, shoulders, twist, wrists, ankles x4; look far away 20 sec x3; sit tall; breathe in 4 out 6 x4.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
