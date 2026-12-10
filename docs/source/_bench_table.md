| Mode | Library | `status --short --branch` | `commit -m ... --amend` | `log --oneline --graph ...` | `clone URL ... --depth 1` | `--help` |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **warm** | argparse | 14.2µs | 17.3µs | 24.1µs | 17.7µs | 116.6µs |
|  | argparse-rich | n/a | n/a | n/a | n/a | 473.1µs |
|  | click | 77.0µs | 82.7µs | 95.1µs | 86.8µs | 161.7µs |
|  | click-rich | n/a | n/a | n/a | n/a | 2.80ms |
|  | typer | 143.9µs | 82.1µs | 91.6µs | 88.7µs | 3.36ms |
|  | cyclopts | 4.90ms | 6.07ms | 7.05ms | 6.00ms | 4.86ms |
|  | cappa | 61.7µs | 116.3µs | 140.5µs | 149.9µs | 3.54ms |
| **cold** | argparse | 1.11ms | 1.18ms | 1.13ms | 1.11ms | n/a |
|  | click | 315.2µs | 309.1µs | 324.0µs | 312.3µs | n/a |
|  | typer | 3.35ms | 3.13ms | 3.82ms | 3.26ms | n/a |
|  | cyclopts | 6.49ms | 8.06ms | 8.59ms | 7.31ms | n/a |
|  | cappa | 2.74ms | 2.81ms | 2.69ms | 2.69ms | n/a |
| **e2e** | argparse | 38.64ms | 41.17ms | 38.10ms | 38.69ms | 39.07ms |
|  | argparse-rich | 64.70ms | 65.34ms | 64.90ms | 65.97ms | 68.47ms |
|  | click | 50.69ms | 51.79ms | 52.74ms | 50.91ms | 53.05ms |
|  | click-rich | 59.27ms | 62.07ms | 57.82ms | 60.51ms | 101.09ms |
|  | typer | 131.59ms | 128.46ms | 142.84ms | 125.72ms | 142.56ms |
|  | cyclopts | 84.73ms | 85.09ms | 90.37ms | 83.17ms | 157.18ms |
|  | cappa | 76.33ms | 73.10ms | 77.52ms | 77.29ms | 99.62ms |
