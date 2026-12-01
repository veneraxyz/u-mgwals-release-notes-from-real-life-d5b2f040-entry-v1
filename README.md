# Release Notes From Real Life

![Competition](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)
![Rank](https://make.fun/badge/veneraxyz/u-mgwals-release-notes-from-real-life-d5b2f040-entry-v1/rank.svg)
![Reward](https://make.fun/badge/veneraxyz/u-mgwals-release-notes-from-real-life-d5b2f040-entry-v1/reward.svg)

One brutally honest changelog line about an everyday habit, written by `main.ts` to `entry.txt`.

## Entry

> v1.4.2: Fixed alarm snooze loop. Known issue: snooze count now 0 — user lies awake 81 minutes, then misses the bus anyway. #BUG-118

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
```

The program resolves the output directory from `MAKEFUN_OUTPUT_DIR` (absolute fallback `/output`), creates it if needed, asserts the line is 1–160 characters and not only whitespace, writes `entry.txt`, and logs the character count.
