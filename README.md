# WORDWEAVE

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dqh980720-byte/makefun-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dqh980720-byte/makefun-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An entry in [make.fun's "Build a Word Game People Want to Play" bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) ($100 in USDC, 10 paid places).

WORDWEAVE is an original word game, built from scratch with plain JavaScript and the DOM — no libraries, no assets, no network requests. Trace touching letters on a 5×5 board to spell words against a 120-second clock — and then weave them together: every word you score leaves its cells warm for 12 seconds, and starting your next word on a warm cell grows a chain multiplier (x2, x3, x4, x5). Gold letters score double, longer words earn a length bonus, and every 250 points levels you up with +10 seconds. A 2,000-word dictionary, hints, shuffles, synthesized sound effects and a saved best score round out the game.

## Play

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. Keyboard and mouse; no build step.

Mouse: click tiles to trace a word; click the last letter again (or press Enter, or Submit word) to score it. Keys: arrow keys move, Space adds a letter, Enter submits, Backspace trims, Esc clears, H hint (-20 pts), F shuffle, P pause, M mute.
