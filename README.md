[![make.fun bounty](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/hajilok/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/hajilok/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?ref=41fw6r6c)

# Nobody Craves Salad

This repository holds a single-sentence entry for a dinner-table argument contest.
The task is to state one unpopular food opinion sharply enough to start a debate.
My line accuses salad eaters of craving the credit for the choice far more than the salad itself.
That accusation works because nearly everyone at a table has ordered the virtuous option.
It also gives the other side an easy, personal reason to argue back immediately.
The sentence stays short so the turn lands before anyone can qualify it away.
There is no setup, no list, and no second clause wandering off after the punch.
The semicolon does the timing work that a spoken pause would do at the table.

## How to run

Run the entrypoint with Node from the repository root:

```sh
node main.ts
```

The program creates the output directory when it does not already exist.
It then writes the entry sentence to `/output/entry.txt` as UTF-8 text.
Nothing else is printed, fetched, or configured during the run.

## Approach

The code keeps the sentence in one clearly named constant at the top level.
A small validation helper checks that the line is non-blank and within the length cap before writing.
It also rejects embedded newlines so the entry remains exactly one line.
Those small guards make an accidental edit fail loudly instead of scoring zero.
Everything else is plain Node filesystem calls with no dependencies to install.
