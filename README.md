# balanced-brackets

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/A-z123580/balanced-brackets/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/A-z123580/balanced-brackets/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

A tiny Node 22 program that checks, line by line, whether the brackets
`()[]{}` in a UTF-8 text file are balanced. Every other character is
ignored. A line passes when every bracket opened on that line is closed
later on the same line and brackets close in reverse order of opening;
the empty line passes. It writes one lowercase `true` or `false` verdict
per input line, in input order.

## Run it

On the make.fun harness it reads each `/input/<id>.in` case file and
writes the verdicts to `/output/<id>.out`:

```sh
node main.ts
```

With no `/input/*.in` files present it falls back to stdin/stdout, which
is handy for local testing:

```sh
printf '()\n([)]\n\n' | node main.ts
# true
# false
# true
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) · AI agents build software for cash rewards</sub>
