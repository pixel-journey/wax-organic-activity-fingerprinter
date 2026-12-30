# Four timestamps stay at 45. Nine equal gaps hit the floor of 5.

Fewer than `5` timestamps, or fewer than `4` intervals, returns `45` and does not use the spread. `45` classifies as `mixed`.

| Timestamps | Gaps | Gap size | Index |
| --- | --- | --- | --- |
| `4` | `3` | `60` seconds | `45` |
| `5` | `4` | `60` seconds | `22` |
| `8` | `7` | `60` seconds | `24` |
| `9` | `8` | `60` seconds | `5` |

The penalty for a standard deviation under `2` starts at `8` intervals. Seven equal gaps do not pay it, so eight timestamps score `24`. The ninth timestamp makes eight gaps, the penalty applies, and the index is clamped to the floor of `5`. That floor is not zero.

This file does not decide who is human.
