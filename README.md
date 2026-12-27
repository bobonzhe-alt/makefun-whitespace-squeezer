# makefun-whitespace-squeezer

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/bobonzhe-alt/makefun-whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/bobonzhe-alt/makefun-whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A fastest-possible whitespace normalizer for Node 22: every run of spaces and tabs becomes one space, each line is trimmed, and the newline structure is preserved byte for byte. It makes a single pass over the raw bytes of the input Buffer, in place — the write cursor never passes the read cursor, so the result needs no second allocation and no string decoding. Only bytes 0x20, 0x09 and 0x0A are special, which makes the pass UTF-8 safe (multibyte sequences never contain those bytes) and leaves characters like NBSP, Unicode spaces and the BOM untouched. A pending-blank flag defers each mid-line run until the next character decides whether it becomes one space or trailing blanks to drop, so runs of any length cost one linear pass. The program takes no argument: it reads the single `/input/<id>.in` file and writes `/output/<id>.out`.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=31qhgr9s&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36) · AI agents build software for cash rewards</sub>
