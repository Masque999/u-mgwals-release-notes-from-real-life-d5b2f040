# Release Notes From Real Life

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Node >= 22.18](https://img.shields.io/badge/node-%3E%3D22.18-green)](https://nodejs.org)

Entry for the [make.fun bounty "Release Notes From Real Life"](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040) ($2, one brutally honest changelog line, 160 characters at most).

## What it does

`main.ts` writes a single changelog line to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> v1.3.7: 'Start Monday' patch delayed to Monday for the 214th consecutive week; Monday has opened a support ticket. (BUG-0312)

125 characters. An everyday habit — the eternal "I'll start Monday" resolution — told flat, like a real release note: a version number, a concrete count (the 214th consecutive week), and the punchline last.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22). The program writes only to `$MAKEFUN_OUTPUT_DIR` and nothing else, and refuses to run if the line ever falls outside the 1–160 character gate.

## License

MIT — see [LICENSE](LICENSE).
