[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/penningtonfdangelog-design/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/penningtonfdangelog-design/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# Sum up 3 December's world news in one image

One newspaper front page summing up Thursday 3 December 2026 in six stories,
built for [make.fun's "Sum up 3 December's world news in one image" bounty](https://make.fun/bounty/news-image-20261203)
($100 total prize, $20 for 1st place).

## The six stories

| Story | What happened |
| --- | --- |
| Kyiv under fire | Russian strikes killed 25 across Ukraine; the German embassy in Kyiv was damaged |
| Boat disaster | At least 224 feared dead after a migrant boat capsized off Mauritania |
| Kim in Beijing | Xi Jinping vowed firm support to Kim Jong Un on his first state visit to China |
| India votes | Bills to expand parliament passed the Lok Sabha |
| Nvidia grilled | Nvidia chief Jensen Huang was questioned in Congress over chips reaching China |
| Spain decides | Feijóo vowed to govern after his PP won Spain's election |

Sources checked on the morning of 3 December 2026 (CST): Reuters world news
summary, AP via DailyFoxNews, WSJ, CNN, BBC, swarms.news daily summary.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) copies `news.jpg`
(1024×1024 JPEG, about 225 KB) to `/output/entry.png`. Set
`MAKEFUN_OUTPUT_DIR` to write elsewhere for a local test:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical output.
