[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/pranatakripto95/ember-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/pranatakripto95/ember-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

# Ember Programmer Horoscope

The funniest one-line horoscope for a programmer — 98 characters — for the [make.fun bounty](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).

> The stars promise a quiet week on call, which is how you will know the outage has already started.

It opens like a genuine horoscope, a calm forecast in the second person, then turns on the last clause: a quiet on-call week is the one promise no on-call engineer trusts, because silence is exactly what an outage already in progress looks like from the inside.

## Run

```sh
node main.ts
```

`main.ts` checks the line against the gate (non-blank, 1–159 characters, a single line), writes it to `/output/entry.txt`, then reads the file back to confirm what is on disk matches the intended line exactly.
