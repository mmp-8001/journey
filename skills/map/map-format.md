# Map format

## `persona.md`

A persona is how someone behaves, not their age and hobbies. Each field changes what you notice on the walk. End every line with its evidence.

```markdown
---
status: draft # draft | waiting | finished
date: 2026-01-31 # last change to the map
commit: abc1234 # what the last walk ran on; set after it, empty if not walked
walked_on: Android emulator, or Chrome at 390px # or: not walked, and why
---

# <Role>

**Goal**: one sentence; quote marks only for what a real person said
**Starts when**: what happens in their life, before the app
**Ends when**: the habit, or the drop-off

- **Knows**: what they know already, and use today instead of the app
- **Does**: how they go about things: hands full, a child waiting, replies later
- **Arrives thinking**: what they believe before opening it
- **Blind spots**: what they miss without knowing
- **Put off by**: what costs their trust
- **Leaves over**: what makes them give up
- **Gives it**: seconds or minutes, on what phone and what connection
- **Done when**: something visible on a screen that proves the goal is met

## Open questions

- <what is unknown, or which two docs disagree>
```

## `map.canvas`

[JSON Canvas 1.0](https://jsoncanvas.org/spec/1.0/). Write and edit it through a JSON serializer in a throwaway script, never by hand. File paths are relative to the vault `product.md` names: with `docs`, `journeys/<person>/screens/3-sign.png`.

### Layout

Stages are columns, left to right. Rows are the same for every stage:

| Row              | One card says                                                              |
| ---------------- | -------------------------------------------------------------------------- |
| Stage            | Its number and name, what sets it off. Mark at most 3 as **make or break** |
| Does             | What they do, in the app or outside it; after the walk, outcome and taps   |
| Screen           | The screenshot (a `file` node), or "outside the app"                       |
| Thinks and feels | A quote-length thought and one named feeling: relief, dread, impatience    |
| Works            | What already goes well here, so a fix does not break it                    |
| Hurts            | What goes wrong, when, and what it costs them                              |
| Could be         | An opening for a better experience, not a designed solution. Feeds step 9  |

- Column `n` starts at `x = (n - 1) * 480`; cards are 400 wide. Row labels sit at `x = -300`, 240 wide.
- A phone screenshot card is 400 × 860, a desktop one 400 × 260. Text cards scroll when too short, so allow about 30px a line plus 60.
- A second card in a cell goes under the first with a 20px gap. The tallest cell sets the row's height; leave 60 between rows.
- Below the rows, two `group` nodes: **Problems**, empty until step 7 and then ranked left to right, and **Find out next**.
- Top left, a header card: the person, the goal, the date, what it was walked on, how many interviews, and the four evidence colours. Until the first interview it also says **Hypothesis: nobody interviewed yet**.

### Cards

Header, row label, stage and "outside the app" cards have ids starting `h-`. **Hurts** cards are `s<stage>-hurts-<n>`: the check finds them by it. Every other text card holds one claim and ends on its own line with its evidence, in the evidence's colour. A claim with two kinds of evidence uses the strongest. Two claims are two cards.

```
They sign the form at the door, with the school bus waiting.

— user: p1, p3
```

The last line is one of:

- `— user: p1, p3`, naming notes that exist in `interviews/`
- `— app: busy` with the pass or passes it was seen in: `empty`, `busy`, `offline`
- `— doc: docs/prd.md`, a path from the repo root
- `— guess`

A problem card sits in the **Problems** group, and has `user` or `app` evidence and at least one arrow from a **Hurts** card. It starts with its rank, grade and Often, then the problem, then the issue once there is one:

```
**1 · P1 · Often 3**
A half-filled form looks the same as a sent one, so the school never gets it.
#123

— app: busy
```

When the user set a grade the evidence does not support, add a line above the evidence: `Grade set by the owner; the evidence says P0`.

Once fixed, its first line becomes `**Solved · P1**` and the ranks below it move up.

### Arrows

- Each stage to the next, right side to left side. If the journey repeats, one arrow back, labelled with how often.
- Once problems are ranked, each **Hurts** card to the problem it feeds. A card can feed two: its own, and a cause it shares.
