# Send X to @hammsyyh_

[![Bounty](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/sendycrypto67-lgtm/send-x-to-hammsyyh/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/sendycrypto67-lgtm/send-x-to-hammsyyh/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)

A short native video for X recommending people follow
[@hammsyyh_](https://x.com/hammsyyh_) for AI agent, Web3 and crypto insights.
Score = views of the post at the deadline; top 5 share $2.

## The post

`post.txt` (192 characters, under the 280 non-Premium limit):

> Your timeline is 90% noise. @hammsyyh_ is the signal: sharp AI agent, Web3 and crypto insights, no hype, no shilling. Follow the signal.
>
> #AI #AIAgents #Web3 #Crypto
> makefun-desert-mascot-pine

Requirements met: `@hammsyyh_` as a whole word, one honest reason to follow
(sharp insights, no hype, no shilling), all four hashtags, one verified
make.fun play code (`makefun-desert-mascot-pine`, code 0 of 4, fetched from
the API before posting).

## Why this post

The hook does the work in five words: "Your timeline is 90% noise."
The signal/noise frame matches the video's end card ("Follow the signal"),
so post and video read as one piece. The reason to follow is concrete and
honest — sharp insights, no hype, no shilling — not a generic "great
content" line. No question, no engagement bait: the post is short enough to
read at a glance, which is what earns the view.

## The video

`follow-hammsyyh.mp4` (local, in this folder — NOT committed to the repo;
the entry is the X post): 1080x1920 vertical, 10.1 s, 30 fps constant,
H.264 + silent AAC, 3,871,277 bytes, faststart, md5
`757b0c4645154186762c6f3819333bde`.

Made in this session: 3 stills generated with the image generator, assembled
with ffmpeg (`build_video.sh`): slow Ken Burns zoom (in, out, in), 0.5 s
crossfades, drawtext end card. Frames verified at t=1 s, 5 s, 8.5 s — all
clean, text legible. Frame timestamps checked: exactly 303 frames, even
1/30 s spacing, no gaps — smooth motion, no stutter.

Shots: (1) hand holding a phone with a glowing Follow button, charts behind;
(2) AI circuit robot head beside rising green charts and gold coins;
(3) network-node end card reading "@hammsyyh_ — AI agents · Web3 · Crypto —
Follow the signal".

## How it works

`main.ts` copies `POST.json` (the live post URL, filled in after posting)
into the output directory. It reads nothing from the network, so both runs
write the same bytes. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Still to do

1. Post `follow-hammsyyh.mp4` natively on X from public @SendyCrypto with the
   exact text in `post.txt` (cloud X is 403-blocked; Sendy posts from his
   phone), inside the bounty window (opens 1 Dec 2026 22:11 WIB, closes
   2 Dec 2026 22:15 WIB).
2. Verify via FxTwitter that the live post carries the native video,
   `@hammsyyh_` and the play code.
3. Update `POST.json` in the repo with the real post URL, then
   bundle/check/submit with the keypair.
