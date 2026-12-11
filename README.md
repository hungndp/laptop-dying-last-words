# laptop-dying-last-words

[![make.fun competition](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/hungndp/laptop-dying-last-words/rank.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/hungndp/laptop-dying-last-words/reward.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

Entry for the make.fun competition
[The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658):
a program that writes one line (1–120 characters) — the last words of a
laptop dying at 1% battery with a flickering screen.

## The line

> You ran 47 tabs on me for 3 years without one thank-you, Dave. I'm matching your effort now: 1%.

96 characters. A resentful worker returning three years of neglect at
exactly the number left on its battery meter — the 1% is the punchline,
not a timer.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to
`/output/entry.txt`. Requires Node 22.18+ (native TypeScript). No
dependencies.

## License

MIT — see [LICENSE](LICENSE).
