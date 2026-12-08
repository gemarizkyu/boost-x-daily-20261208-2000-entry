# boost-x-daily-20261208-2000-entry

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/gemarizkyu/boost-x-daily-20261208-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/gemarizkyu/boost-x-daily-20261208-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for the [make.fun bounty](https://make.fun/bounty/boost-x-daily-20261208-2000)
"Boost make.fun's newest posts on X" (`boost-x-daily-20261208-2000`, total pool
$100, 1st place $20, top 50 share). Up to 4 posts of my own on X, each one a
quote of a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), all from one public account
(@Breecilla). Each post is written in its own words, carries `make.fun` /
`@makefunai` and one of my make.fun play codes, and the same account likes
each make.fun post it answers. The posts are listed in
[`POSTS.json`](POSTS.json) at the repository root. Deadline: 10 Dec 2026
03:00 WIB (2026-12-09T20:00:00Z); score is 2 points per repost and per quote
and 1 point per like, summed over the four posts.

## The posts

Play code for all four: `makefun-garlic-calypso-beacon`. Floor post of the
pool: https://x.com/makefunai/status/2129903139817922825 (Rakazo).

| # | make.fun post | Draft quote (from @Breecilla) |
|---|---------------|-------------------------------|
| 1 | https://x.com/makefunai/status/2129903139817922825 (Elie Steinbock, Rakazo, open-source app for AI bots, $5K MRR in a month) | "An app for AI bots, open source, sketched by Claude and assembled by Cursor while its maker slept — and a month later it was already earning. That speed is why I keep watching make.fun. @makefunai" |
| 2 | https://x.com/makefunai/status/2130054905956106570 (Gil Hildebrand, Subscribr, AI YouTube scriptwriting, $30K+/month) | "YouTubers pay for scripts, so Gil taught Claude Code to write them — now Subscribr brings in more than thirty grand a month. One focused tool, one clear job, done well. make.fun @makefunai" |
| 3 | https://x.com/makefunai/status/2130159120573501688 (Daniel Pope, The Marketing Vault, built with Lovable, ~$12K/month) | "No coding background, no team — Daniel wrapped his marketing know-how into an app with Lovable and it now grosses about twelve thousand a month. Knowledge is the product here. @makefunai make.fun" |
| 4 | https://x.com/makefunai/status/2130201577667584226 (Dan Kulkov, Wow Keywords, App Store keyword tool, $26.8K Stripe-verified) | "Helping apps get found in the store sounds small until the Stripe dashboard says twenty-six point eight thousand dollars. Dan built Wow Keywords with AI and let the numbers speak. @makefunai make.fun" |

Each draft ends with the play code `makefun-garlic-calypso-beacon`. Full
drafts with pool texts live in [`posts.json`](posts.json). Each pool post must
be liked from @Breecilla before submitting, and the quotes must be posted as
Quote (Repost → Quote) of the pool post, not as plain reposts or replies
under someone else's reply.

**Status: the four quotes are drafted but not yet posted.** `POSTS.json`
still holds the placeholder until the quotes go up on X from @Breecilla;
replace it with the four real post URLs, then bundle and submit before the
deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

[`main.ts`](main.ts) (Node 22, standard library only) copies `POSTS.json`
byte for byte into the output directory. It makes no network calls, reads
nothing outside this repository, and writes the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/r/yyra59b6)</sub>
