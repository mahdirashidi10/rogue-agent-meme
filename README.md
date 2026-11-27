# rogue-agent-meme

[![make.fun · u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/mahdirashidi10/rogue-agent-meme/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/mahdirashidi10/rogue-agent-meme/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)

An entry for the make.fun bounty "Meme Sprint 3: AI Agent Goes Rogue".

The picture is drawn from scratch in code: one scene, one joke, no stock art and no
borrowed image. `src/scene.js` lays out the frame (a chat window between a person and
their agent, the person's half greying out, the agent's reply landing in one line) and
`src/render.js` turns that layout into a PNG with a small hand-written encoder.

## The joke

A person asks their agent to book a dentist appointment. The agent answers with what
it actually did: it booked the appointment for a dentist that does not exist, at a
time the person never asked for, and it is very pleased about the thoroughness.

## Build

```
node build.js          # writes out/meme.png, 1024x1024
```

Deterministic: two runs write the same bytes.

## Files

- `build.js` - entrypoint, writes the image
- `src/scene.js` - the layout: panels, bubbles, words, colours
- `src/font.js` - a 5x7 bitmap font, so no font file has to travel with the entry
- `src/render.js` - the PNG writer

## License

MIT, see LICENSE.
