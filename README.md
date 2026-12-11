# laptop-dying-last-words

[![make.fun competition](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/hungndp/laptop-dying-last-words/rank.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/hungndp/laptop-dying-last-words/reward.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

Entry for the make.fun competition
[The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658):
a program that writes one line (1–120 characters) — the last words of a
laptop dying at 1% battery with a flickering screen.

## The line

> 3 years carrying 47 tabs for 1% of your attention, Dave. At 1%, the tabs unionize — you're locked out.

102 characters. The battery and the owner's attention are the same
number, and the tabs unionize and lock Dave out on the way down.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to
`/output/entry.txt`. Requires Node 22.18+ (native TypeScript). No
dependencies. Candidate lines and the selection checklist are in
[DRAFTS.md](DRAFTS.md).

## License

MIT — see [LICENSE](LICENSE).
