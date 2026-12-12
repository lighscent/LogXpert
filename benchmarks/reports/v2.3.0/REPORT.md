# Benchmark report — bench-standard-null

Run: 2026-12-12 15:49:01.011 UTC · commit `f67a327`

## Environment

| key | value |
| --- | --- |
| node | v22.23.5 |
| platform/arch | linux / x64 |
| CPU | Intel(R) Xeon(R) 6975P-C x4 |
| suite | standard (reps 5, warmup 2000) |
| sink | null · isolate yes · order round |
| versions | bunyan@1.8.15, console@v22.23.5, logxpert@2.3.0, pino@10.4.0, winston@3.19.0 |

## Classement global

![global ranking](ranking.svg)

| rang | logger | version | score moyen | scénarios |
| ---: | --- | --- | ---: | ---: |
| 1 | console | v22.23.5 | 79.9 % | 6 |
| 2 | pino | 10.4.0 | 77.4 % | 9 |
| 3 | logxpert ★ | 2.3.0 | 54.4 % | 9 |
| 4 | winston | 3.19.0 | 43.5 % | 9 |
| 5 | bunyan | 1.8.15 | 27.6 % | 9 |

_Méthode : pour chaque scénario, score = ops/s ÷ meilleur du scénario (runs `ok` uniquement), puis moyenne à poids égal. Les `skipped`/`error` sont exclus._

## Results

![ops/s chart](chart.svg)

### text

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 5.80M | +317.7 % | 173 | 100000 | 107.8 KB |
| pino | 10.4.0 | ok | 1.73M | +24.5 % | 579 | 100000 | 185.2 KB |
| logxpert | 2.3.0 | ok | 1.39M | référence | 721 | 100000 | 401.6 KB |
| winston | 3.19.0 | ok | 935.6k | -32.6 % | 1069 | 100000 | 55.06 MB |
| bunyan | 1.8.15 | ok | 625.3k | -54.9 % | 1599 | 100000 | 91.0 KB |

### structured

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 1.17M | +11.8 % | 853 | 100000 | 1.64 MB |
| logxpert | 2.3.0 | ok | 1.05M | référence | 953 | 100000 | 109.6 KB |
| console | v22.23.5 | ok | 741.6k | -29.3 % | 1348 | 100000 | 602.5 KB |
| bunyan | 1.8.15 | ok | 485.6k | -53.7 % | 2059 | 100000 | 1.32 MB |
| winston | 3.19.0 | ok | 470.8k | -55.1 % | 2124 | 100000 | 79.80 MB |

### context

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 2.07M | +124.5 % | 482 | 100000 | 1.07 MB |
| logxpert | 2.3.0 | ok | 924.3k | référence | 1082 | 100000 | 309.4 KB |
| winston | 3.19.0 | ok | 626.6k | -32.2 % | 1596 | 100000 | 65.43 MB |
| bunyan | 1.8.15 | ok | 545.9k | -40.9 % | 1832 | 100000 | 138.6 KB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### json

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 1.19M | +52.5 % | 839 | 100000 | 585.7 KB |
| logxpert | 2.3.0 | ok | 782.0k | référence | 1279 | 100000 | -26.2 KB |
| winston | 3.19.0 | ok | 466.1k | -40.4 % | 2145 | 100000 | 112.00 MB |
| bunyan | 1.8.15 | ok | 459.2k | -41.3 % | 2178 | 100000 | 161.5 KB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### error

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 805.9k | +25.5 % | 1241 | 30000 | 572.7 KB |
| logxpert | 2.3.0 | ok | 642.1k | référence | 1557 | 30000 | 245.1 KB |
| winston | 3.19.0 | ok | 564.4k | -12.1 % | 1772 | 30000 | 16.68 MB |
| pino | 10.4.0 | ok | 446.7k | -30.4 % | 2239 | 30000 | 1.31 MB |
| bunyan | 1.8.15 | ok | 262.5k | -59.1 % | 3809 | 30000 | 696.4 KB |

### disabled

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 185.17M | +8557.7 % | 5.4 | 200000 | 36.5 KB |
| winston | 3.19.0 | ok | 3.88M | +81.3 % | 258 | 200000 | 404.2 KB |
| logxpert | 2.3.0 | ok | 2.14M | référence | 468 | 200000 | 428.9 KB |
| bunyan | 1.8.15 | ok | 616.9k | -71.2 % | 1621 | 200000 | 1.20 MB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### nested

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| logxpert | 2.3.0 | ok | 191.8k | référence | 5215 | 30000 | 456.0 KB |
| pino | 10.4.0 | ok | 175.4k | -8.5 % | 5700 | 30000 | 305.3 KB |
| winston | 3.19.0 | ok | 127.8k | -33.4 % | 7827 | 30000 | 69.88 MB |
| bunyan | 1.8.15 | ok | 94.9k | -50.5 % | 10534 | 30000 | 1.00 MB |
| console | v22.23.5 | ok | 49.2k | -74.4 % | 20338 | 30000 | 1.77 MB |

### large

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 466.2k | +1547.7 % | 2145 | 30000 | 413.6 KB |
| winston | 3.19.0 | ok | 369.8k | +1207.1 % | 2704 | 30000 | 19.86 MB |
| pino | 10.4.0 | ok | 91.0k | +221.7 % | 10988 | 30000 | 7.8 KB |
| bunyan | 1.8.15 | ok | 49.2k | +73.8 % | 20336 | 30000 | 977.2 KB |
| logxpert | 2.3.0 | ok | 28.3k | référence | 35346 | 30000 | -5.22 MB |

### volume

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 1.47M | +26.3 % | 681 | 100000 | 72.5 KB |
| console | v22.23.5 | ok | 1.33M | +14.3 % | 753 | 100000 | 13.54 MB |
| logxpert | 2.3.0 | ok | 1.16M | référence | 860 | 100000 | 565.9 KB |
| winston | 3.19.0 | ok | 705.0k | -39.3 % | 1418 | 100000 | 57.22 MB |
| bunyan | 1.8.15 | ok | 557.7k | -52.0 % | 1793 | 100000 | 1000.3 KB |

## Skips

- console :: context :: null — skipped: console has no child loggers
- console :: json :: null — skipped: console has no JSON serialization (would be user-side JSON.stringify)
- console :: disabled :: null — skipped: console has no levels (nothing to disable)

## Notes

- Bars are scaled to the best logger **within each scenario**; bar lengths are not comparable across scenarios.
- Scenario tables show the status only; skip/error reasons are listed under Skips above.
- Numbers are medians over reps; see the sibling `.json` file for per-rep detail.
