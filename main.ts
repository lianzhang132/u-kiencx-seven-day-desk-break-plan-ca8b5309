import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Seven-day desk-break plan: one routine a day, five minutes or less, no
// equipment, at the desk. Covers neck and shoulders, eye rest, posture,
// breathing, wrists, walking and a full reset. Every move is gentle and
// beginner-safe: no bouncing, no forcing, stop if anything hurts.
const ENTRY =
  "Seven Days, Five Minutes: Desk-Break Plan (no equipment, at your desk \u2014 your chair is not a prison)\n\n" +
  "Mon 10:00 Neck & shoulders: slow neck rolls, 5 each way; shoulder rolls, 10 back; chin tucks, hold 5s x5.\n" +
  "Tue 11:00 Eye rest: gaze out the window 20s; near-far focus x5; slow blinks x10; palm eyes 30s.\n" +
  "Wed 14:00 Posture: sit tall, squeeze shoulder blades 5s x8; stand, hands on hips, gentle back bend, hold 10s x3.\n" +
  "Thu 15:00 Breathing reset: in 4s, hold 4s, out 6s, x6 breaths; drop shoulders on every exhale.\n" +
  "Fri 10:30 Wrists & fingers: wrist circles 10 each way; spread fingers wide, hold 5s x5; shake hands 20s.\n" +
  "Sat 10:00 Walk & stretch: 5-min walk, arms swinging; overhead reach, hold 15s; calf stretch 20s each leg.\n" +
  "Sun 16:00 Full reset: repeat your favourite day, then 2 min slow breathing, in 4s out 6s \u2014 and notice how much looser Monday feels.\n\n" +
  "Gentle only: never bounce or force a stretch; stop if anything hurts. Five minutes beats zero minutes, every single day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
