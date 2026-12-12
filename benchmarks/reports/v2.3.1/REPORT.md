# Benchmark report — bench-standard-null

Run: 2026-12-12 16:01:39.574 UTC · commit `10ed370`

## Environment

| key | value |
| --- | --- |
| node | v22.23.5 |
| platform/arch | linux / x64 |
| CPU | AMD EPYC 7763 64-Core Processor x4 |
| suite | standard (reps 5, warmup 2000) |
| sink | null · isolate yes · order round |
| versions | bunyan@2.0.5, console@v22.23.5, logxpert@2.3.1, pino@10.4.0, winston@3.19.0 |

## Classement global

![global ranking](ranking.svg)

| rang | logger | version | score moyen | scénarios |
| ---: | --- | --- | ---: | ---: |
| 1 | console | v22.23.5 | 78.8 % | 6 |
| 2 | pino | 10.4.0 | 78.0 % | 9 |
| 3 | logxpert ★ | 2.3.1 | 54.1 % | 9 |
| 4 | winston | 3.19.0 | 40.4 % | 9 |
| 5 | bunyan | 2.0.5 | 28.6 % | 9 |

_Méthode : pour chaque scénario, score = ops/s ÷ meilleur du scénario (runs `ok` uniquement), puis moyenne à poids égal. Les `skipped`/`error` sont exclus._

## Results

![ops/s chart](chart.svg)

### text

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 3.22M | +305.2 % | 311 | 100000 | 84.8 KB |
| pino | 10.4.0 | ok | 1.09M | +37.1 % | 919 | 100000 | 267.4 KB |
| logxpert | 2.3.1 | ok | 793.6k | référence | 1260 | 100000 | 369.9 KB |
| winston | 3.19.0 | ok | 527.7k | -33.5 % | 1895 | 100000 | 55.63 MB |
| bunyan | 2.0.5 | ok | 385.6k | -51.4 % | 2593 | 100000 | 109.0 KB |

### structured

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 711.8k | +17.4 % | 1405 | 100000 | 199.4 KB |
| logxpert | 2.3.1 | ok | 606.4k | référence | 1649 | 100000 | 415.6 KB |
| console | v22.23.5 | ok | 427.5k | -29.5 % | 2339 | 100000 | 607.4 KB |
| bunyan | 2.0.5 | ok | 310.2k | -48.9 % | 3224 | 100000 | 1.29 MB |
| winston | 3.19.0 | ok | 272.1k | -55.1 % | 3676 | 100000 | 80.41 MB |

### context

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 1.33M | +145.6 % | 749 | 100000 | 511.9 KB |
| logxpert | 2.3.1 | ok | 543.3k | référence | 1841 | 100000 | 944.9 KB |
| bunyan | 2.0.5 | ok | 352.2k | -35.2 % | 2839 | 100000 | 112.5 KB |
| winston | 3.19.0 | ok | 340.0k | -37.4 % | 2941 | 100000 | 65.32 MB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### json

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 776.3k | +69.3 % | 1288 | 100000 | 648.5 KB |
| logxpert | 2.3.1 | ok | 458.5k | référence | 2181 | 100000 | 338.1 KB |
| bunyan | 2.0.5 | ok | 285.4k | -37.7 % | 3504 | 100000 | 1.31 MB |
| winston | 3.19.0 | ok | 279.7k | -39.0 % | 3576 | 100000 | 111.07 MB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### error

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 441.9k | +10.1 % | 2263 | 30000 | 572.5 KB |
| logxpert | 2.3.1 | ok | 401.3k | référence | 2492 | 30000 | 155.4 KB |
| winston | 3.19.0 | ok | 346.3k | -13.7 % | 2888 | 30000 | 13.97 MB |
| pino | 10.4.0 | ok | 284.7k | -29.1 % | 3512 | 30000 | 1.43 MB |
| bunyan | 2.0.5 | ok | 175.3k | -56.3 % | 5704 | 30000 | 563.9 KB |

### disabled

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 72.24M | +4868.0 % | 13.8 | 200000 | 36.5 KB |
| winston | 3.19.0 | ok | 2.32M | +59.9 % | 430 | 200000 | -151.2 KB |
| logxpert | 2.3.1 | ok | 1.45M | référence | 688 | 200000 | 245.2 KB |
| bunyan | 2.0.5 | ok | 377.9k | -74.0 % | 2646 | 200000 | 693.0 KB |
| console | v22.23.5 | skipped | n/a | n/a | n/a | n/a | n/a |

### nested

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| logxpert | 2.3.1 | ok | 129.4k | référence | 7727 | 30000 | 20.6 KB |
| pino | 10.4.0 | ok | 114.6k | -11.5 % | 8730 | 30000 | 366.4 KB |
| winston | 3.19.0 | ok | 84.5k | -34.7 % | 11831 | 30000 | 73.78 MB |
| bunyan | 2.0.5 | ok | 63.9k | -50.6 % | 15648 | 30000 | 1.32 MB |
| console | v22.23.5 | ok | 29.1k | -77.5 % | 34390 | 30000 | 1.81 MB |

### large

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| console | v22.23.5 | ok | 413.2k | +2263.8 % | 2420 | 30000 | -68.7 KB |
| winston | 3.19.0 | ok | 226.3k | +1194.3 % | 4420 | 30000 | 20.82 MB |
| pino | 10.4.0 | ok | 64.6k | +269.4 % | 15485 | 30000 | 10.5 KB |
| bunyan | 2.0.5 | ok | 35.7k | +104.0 % | 28040 | 30000 | 978.1 KB |
| logxpert | 2.3.1 | ok | 17.5k | référence | 57201 | 30000 | -5.22 MB |

### volume

| logger | version | status | ops/s | vs logxpert | mean ns/op | iterations | heap Δ |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| pino | 10.4.0 | ok | 841.6k | +24.7 % | 1188 | 100000 | 1.60 MB |
| console | v22.23.5 | ok | 757.5k | +12.3 % | 1320 | 100000 | 13.35 MB |
| logxpert | 2.3.1 | ok | 674.7k | référence | 1482 | 100000 | -48.3 KB |
| winston | 3.19.0 | ok | 386.1k | -42.8 % | 2590 | 100000 | 65.90 MB |
| bunyan | 2.0.5 | ok | 338.0k | -49.9 % | 2958 | 100000 | 639.9 KB |

## Skips

- console :: context :: null — skipped: console has no child loggers
- console :: json :: null — skipped: console has no JSON serialization (would be user-side JSON.stringify)
- console :: disabled :: null — skipped: console has no levels (nothing to disable)

## Notes

- Bars are scaled to the best logger **within each scenario**; bar lengths are not comparable across scenarios.
- Scenario tables show the status only; skip/error reasons are listed under Skips above.
- Numbers are medians over reps; see the sibling `.json` file for per-rep detail.
