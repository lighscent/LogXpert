# Benchmark report — bench-standard-null

Run: 2026-12-12 16:14:21.641 UTC · commit `6056005`

## Environment

| key | value |
| --- | --- |
| node | v22.23.5 |
| platform/arch | linux / x64 |
| CPU | Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz x4 |
| suite | standard (reps 5, warmup 2000) |
| sink | null · isolate yes · order round |
| versions | bunyan@2.0.5, console@v22.23.5, logxpert@2.3.1-1, pino@10.4.0, winston@3.19.0 |

## Classement global

![global ranking](ranking.svg)

| rang | logger | version | score moyen | scénarios |
| ---: | --- | --- | ---: | ---: |
| 1 | pino | 10.4.0 | 79.4 % | 9 |
| 2 | console | v22.23.5 | 75.4 % | 6 |
| 3 | logxpert ★ | 2.3.1-1 | 52.0 % | 9 |
| 4 | winston | 3.19.0 | 40.8 % | 9 |
| 5 | bunyan | 2.0.5 | 26.0 % | 9 |

_Méthode : pour chaque scénario, score = ops/s ÷ meilleur du scénario (runs `ok` uniquement), puis moyenne à poids égal. Les `skipped`/`error` sont exclus._

## Results

![ops/s chart](chart.svg)

### text

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 3.30M | +272.4 % | 303 | 100000 | 35.2 KB |
| pino | 10.4.0 | ok | 1.26M | +42.3 % | 793 | 100000 | 233.5 KB |
| logxpert | 2.3.1-1 | ok | 885.8k | référence | 1129 | 100000 | 378.2 KB |
| winston | 3.19.0 | ok | 582.8k | -34.2 % | 1716 | 100000 | 54.94 MB |
| bunyan | 2.0.5 | ok | 356.0k | -59.8 % | 2809 | 100000 | 112.2 KB |

### structured

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 814.9k | +23.8 % | 1227 | 100000 | 1.62 MB |
| logxpert | 2.3.1-1 | ok | 658.4k | référence | 1519 | 100000 | 109.7 KB |
| console | v22.23.5 | ok | 433.3k | -34.2 % | 2308 | 100000 | 627.4 KB |
| winston | 3.19.0 | ok | 304.0k | -53.8 % | 3290 | 100000 | 70.73 MB |
| bunyan | 2.0.5 | ok | 297.4k | -54.8 % | 3363 | 100000 | -269.9 KB |

### context

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 1.46M | +151.9 % | 685 | 100000 | 529.8 KB |
| logxpert | 2.3.1-1 | ok | 579.7k | référence | 1725 | 100000 | 320.8 KB |
| winston | 3.19.0 | ok | 403.3k | -30.4 % | 2480 | 100000 | 64.98 MB |
| bunyan | 2.0.5 | ok | 339.5k | -41.4 % | 2946 | 100000 | 125.5 KB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### json

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 854.1k | +86.6 % | 1171 | 100000 | 618.5 KB |
| logxpert | 2.3.1-1 | ok | 457.6k | référence | 2185 | 100000 | -14.4 KB |
| winston | 3.19.0 | ok | 296.7k | -35.2 % | 3370 | 100000 | 112.77 MB |
| bunyan | 2.0.5 | ok | 260.8k | -43.0 % | 3834 | 100000 | 1.33 MB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### error

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 469.7k | +19.3 % | 2129 | 30000 | 634.1 KB |
| logxpert | 2.3.1-1 | ok | 393.8k | référence | 2539 | 30000 | 103.4 KB |
| winston | 3.19.0 | ok | 357.9k | -9.1 % | 2794 | 30000 | 14.08 MB |
| pino | 10.4.0 | ok | 320.6k | -18.6 % | 3119 | 30000 | -25.5 KB |
| bunyan | 2.0.5 | ok | 181.9k | -53.8 % | 5496 | 30000 | 585.3 KB |

### disabled

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 122.11M | +7695.1 % | 8.2 | 200000 | 36.5 KB |
| winston | 3.19.0 | ok | 2.55M | +62.8 % | 392 | 200000 | 5.4 KB |
| logxpert | 2.3.1-1 | ok | 1.57M | référence | 638 | 200000 | 452.5 KB |
| bunyan | 2.0.5 | ok | 356.1k | -77.3 % | 2808 | 200000 | 664.8 KB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### nested

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| logxpert | 2.3.1-1 | ok | 143.2k | référence | 6985 | 30000 | 513.7 KB |
| pino | 10.4.0 | ok | 124.5k | -13.1 % | 8033 | 30000 | 349.6 KB |
| winston | 3.19.0 | ok | 91.8k | -35.9 % | 10899 | 30000 | 72.50 MB |
| bunyan | 2.0.5 | ok | 69.9k | -51.2 % | 14305 | 30000 | -354.1 KB |
| console | v22.23.5 | ok | 30.0k | -79.1 % | 33350 | 30000 | 1.08 MB |

### large

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 371.9k | +1823.2 % | 2689 | 30000 | 410.6 KB |
| winston | 3.19.0 | ok | 236.4k | +1122.5 % | 4230 | 30000 | 19.74 MB |
| pino | 10.4.0 | ok | 80.1k | +314.1 % | 12488 | 30000 | 58.9 KB |
| bunyan | 2.0.5 | ok | 42.6k | +120.4 % | 23459 | 30000 | 988.1 KB |
| logxpert | 2.3.1-1 | ok | 19.3k | référence | 51709 | 30000 | 8.26 MB |

### volume

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 993.1k | +30.3 % | 1007 | 100000 | 1.59 MB |
| console | v22.23.5 | ok | 779.0k | +2.2 % | 1284 | 100000 | 13.72 MB |
| logxpert | 2.3.1-1 | ok | 761.9k | référence | 1313 | 100000 | -174.7 KB |
| winston | 3.19.0 | ok | 438.1k | -42.5 % | 2283 | 100000 | 66.07 MB |
| bunyan | 2.0.5 | ok | 332.9k | -56.3 % | 3004 | 100000 | 637.1 KB |

## Skips

- console :: context :: null — skipped: console has no child loggers
- console :: json :: null — skipped: console has no JSON serialization (would be user-side JSON.stringify)
- console :: disabled :: null — skipped: console has no levels (nothing to disable)

## Notes

- Bars are scaled to the best logger **within each scenario**; bar lengths are not comparable across scenarios.
- Scenario tables show the status only; skip/error reasons are listed under Skips above.
- Numbers are medians over reps; see the sibling `.json` file for per-rep detail.
