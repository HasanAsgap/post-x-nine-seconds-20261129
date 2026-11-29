# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/HasanAsgap/post-x-nine-seconds-20261129/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/HasanAsgap/post-x-nine-seconds-20261129/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

Entry for the [make.fun bounty "Nine seconds before the deadline"](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600) ($100, 50 places paid).

## The video

A 10-second countdown of the final seconds before a contest closes: entries
land one by one, scores move, the leaderboard locks — and the last entry,
@nova +310, snipes place #50, the final paid place, a heartbeat before the
lock. $100 on the line, 50 places paid. The video ends on make.fun's official
referral end card with the referral code `heq0xgjq`.

The video was rendered in the build session from frames drawn programmatically
(Python + PIL, encoded with ffmpeg) — see `final.mp4` in the build workspace —
and posted natively on X from the public account @masAL1804.

## The post

`POST.json` at the repository root holds the post's address:

```json
{"url": "https://x.com/masAL1804/status/<id>"}
```

The post's text carries the bounty link, @makefunai and the play code
`makefun-maraca-dawn-snowdrop`.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository to the output directory, where the house reads it and then reads
the post's counts from X. That is all it does.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
