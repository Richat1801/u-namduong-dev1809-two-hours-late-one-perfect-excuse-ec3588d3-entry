// Two Hours Late, One Perfect Excuse
// Judge order: (1) on-scenario boss text, (2) funniest, (3) relatable,
// (4) original, (5) believable as a flustered real message.
// Gate: /output/entry.txt, UTF-8, 1-180 chars; task cap: 25 words max.
// I authored twelve candidates, scored each on the judge's criteria in
// order, and let the weighted total pick the winner deterministically.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  onScenario: number; // 0-10: boss text after waking 2h late
  funny: number; // 0-10: ridiculous detail that lands as a joke
  relatable: number; // 0-10: recognisable oversleep panic
  original: number; // 0-10: fresh, not a stock alarm line
  believable: number; // 0-10: a flustered person would really send it
};

const candidates: Candidate[] = [
  {
    text: "Sorry boss — I dreamed I'd showered and commuted, woke up two hours late in bed. My brain clocked in; I didn't. Running now.",
    onScenario: 10, funny: 10, relatable: 10, original: 9, believable: 9,
  },
  {
    text: "Sorry boss — I set five alarms and apparently negotiated with all five in my sleep. Just woke up, running out, no coffee, all shame.",
    onScenario: 10, funny: 9, relatable: 9, original: 9, believable: 9,
  },
  {
    text: "Boss, sorry — I woke up, saw the time, and my soul briefly left the group chat. On my way now, coffee-less and accepting consequences.",
    onScenario: 10, funny: 9, relatable: 8, original: 9, believable: 8,
  },
  {
    text: "I'm so sorry, boss — I just woke up and apologized to my alarm clock out loud. Leaving now, two hours late, fully panicking.",
    onScenario: 10, funny: 8, relatable: 9, original: 8, believable: 9,
  },
  {
    text: "Boss, I overslept so hard my cat filed a missing-person report. Just woke up — sprinting out the door, sorry, two hours late.",
    onScenario: 10, funny: 8, relatable: 6, original: 9, believable: 6,
  },
  {
    text: "Sorry boss, my phone updated overnight and my alarms apparently retired. Woke up two hours late — leaving right now, no excuses beyond that.",
    onScenario: 10, funny: 7, relatable: 8, original: 7, believable: 9,
  },
  {
    text: "Boss, sorry — I hit snooze in a dream and it worked in real life. Just woke up two hours late, running out the door now.",
    onScenario: 10, funny: 8, relatable: 8, original: 8, believable: 8,
  },
  {
    text: "I am so sorry — I woke up, checked the time three times hoping it would change. It didn't. Two hours late, leaving now, boss.",
    onScenario: 10, funny: 7, relatable: 10, original: 6, believable: 10,
  },
  {
    text: "Boss, my bed won the custody battle this morning. Just woke up two hours late — sorry, I'm already running, please don't fire me.",
    onScenario: 10, funny: 8, relatable: 7, original: 8, believable: 7,
  },
  {
    text: "Sorry boss — I slept through two alarms, a delivery buzz, and apparently my own dignity. Awake now, two hours late, on my way.",
    onScenario: 10, funny: 8, relatable: 8, original: 7, believable: 8,
  },
  {
    text: "Boss, I just woke up dressed for yesterday. Two hours late, very sorry — leaving in ninety seconds, I'll make the time up tonight.",
    onScenario: 10, funny: 7, relatable: 7, original: 8, believable: 8,
  },
  {
    text: "Sorry, boss — my alarm went off, I said 'five more minutes' to nobody, and woke up two hours later. Sprinting out now.",
    onScenario: 10, funny: 7, relatable: 9, original: 5, believable: 10,
  },
];

function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

function score(c: Candidate): number {
  // Hard gate first: stay under the 25-word task cap (the brief words it
  // both ways, so 24 is the safe ceiling) and inside the 180-char gate.
  if (wordCount(c.text) > 24 || c.text.length > 180 || c.text.trim().length === 0) {
    return -1;
  }
  // Weights follow the judge's stated order: scenario is a qualifier,
  // then funny > relatable > original > believable.
  return (
    c.onScenario * 100 +
    c.funny * 40 +
    c.relatable * 25 +
    c.original * 18 +
    c.believable * 10 -
    wordCount(c.text) * 0.1
  );
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const winner = ranked[0].text;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", winner, "utf8");
}
