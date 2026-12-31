---
name: map
description: Map one person's journey through this product on an Obsidian canvas, check it against the running app and real interviews, and turn the worst moments into issues ready for impeccable.
argument-hint: <person>
disable-model-invocation: true
allowed-tools: Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/map/check-map.mjs" *) Read(${CLAUDE_PLUGIN_ROOT}/skills/map/**)
---

# Journey map

A journey map shows how one person reaches one goal, in their life first and in the app second. It exists to improve the UX: it ends in a ranked list of **problems** and the issues the user approves. The user takes those to impeccable. You offer ideas in step 9, but you design no screen and fix nothing.

The user decides, and you do not just agree. When a choice of theirs goes against the evidence, say so once and quote it. Then do what they decide.

One word runs through all of it: **evidence**. Every card says where it came from.

| Evidence | Means                                                       | Colour       |
| -------- | ----------------------------------------------------------- | ------------ |
| `user`   | A real person said it or did it: interview, ticket, review  | `"4"` green  |
| `app`    | You saw it in the running app during a walk                 | `"5"` cyan   |
| `doc`    | A repo doc claims it: the owner's belief, not yet confirmed | `"3"` yellow |
| `guess`  | Nobody has shown it, or two docs disagree: an open question | `"1"` red    |

Reading the code tells you where to look. It is not `app` evidence until you have seen the screen. A walk shows what the app does, never what a person feels, so thoughts and feelings stay `guess` until a real person shows them.

## Files

All of it lives in the product's repo, under `docs/journeys/`.

| File                          | Holds                                                                 |
| ----------------------------- | --------------------------------------------------------------------- |
| `product.md`                  | How this product is started, reset and tested; shared by every person |
| `<person>/persona.md`         | Who they are and the goal; its frontmatter holds the run's state      |
| `<person>/map.canvas`         | The map and its ranked problems                                       |
| `<person>/screens/`           | One screenshot per stage                                              |
| `<person>/interview-guide.md` | The questions, in the interview language                              |
| `<person>/interviews/p1.md` … | One note per person interviewed                                       |
| `<person>/interviews/t1.md` … | One note per person quoted from a ticket or a review                  |
| `<person>/ideas.md`           | Ideas for the problems the user picked, and which one they chose      |
| `<person>/issues/`            | The issues, only with `tracker: files`                                |

## Start

If `docs/journeys/product.md` is missing, follow [`product.md`](product.md) first. Otherwise read it.

With no argument, ask which person. Then let the folder choose the part. A `p` note counts unless its frontmatter says `status: running` or `status: partial`:

| Folder                                            | Go to                                                                       |
| ------------------------------------------------- | --------------------------------------------------------------------------- |
| Missing, or `status: draft`                       | [Part 1](#part-1-draft), at the first step not yet done                     |
| `status: waiting`, fewer than 3 `p` notes that count | Say how many are in, point to `/journey:next`, and stop. Go to Part 3 early only if the user says so |
| `status: waiting`, 3 or more `p` notes that count | [Part 3](#part-3-finish)                                                    |
| `status: finished`                                | [Refresh](#refresh), or Part 3 if there are notes the map does not cite yet |

## Part 1: Draft

### 1. Persona and goal

Read the docs `product.md` names, and any other that touches this person. Use the product's own words. Treat every doc as a claim: they often disagree.

Ask the user once whether real people have already spoken: support tickets, reviews, earlier interviews. Copy what each person said, word for word, into its own `interviews/t<n>.md` with where it came from and when, and leave out names, contact details and anything private. That is `user` evidence (`user: t1`). It does not count towards the three interviews.

Write `persona.md` in the shape [`map-format.md`](map-format.md) gives. One person, one goal: what they want from the whole product, not the first need a doc lists. A start before the app and an end at the habit or the drop-off.

Done when every field is filled and carries its evidence, and every place two docs disagree about this person is listed under **Open questions**.

### 2. Stages

Name 5 to 7 stages as things that happen in this person's life, in their words: "a form comes home in the school bag", not "Forms tab". At least one stage happens outside the app.

Show the user the goal, the stages, and any need in the docs that no stage covers. With them, make the strongest case against your own choice, in two or three sentences: what the goal leaves out, what else the docs would support, and which stage rests on the weakest evidence. Wait for their yes before writing the map. If they decide against what the docs say, list it under **Open questions**.

Write `map.canvas` from [`map-format.md`](map-format.md), leaving the screenshot row for the walk, then run the check from the repo root:

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/map/check-map.mjs" docs/journeys/<person>
```

Done when the check passes and every stage has a **Does** card. Fill the other rows only where there is something to say about this person: a `guess` that would fit someone in any other line of work is made specific or deleted.

### 3. Walk

Follow [`walk.md`](walk.md): empty, busy, then offline.

Done when every stage that touches the app has an outcome from all three passes, or a card saying why a pass could not run.

### 4. Correct the map

Replace what the walk disproved, add what it found, and put one screenshot per stage in place. A `doc` or `guess` card the walk confirmed becomes `app`. Set `commit` and `walked_on` in `persona.md` now: by the time the interviews are in, nobody will know.

Done when the check passes and no card contradicts what you saw, or another card.

### 5. Interview guide

Follow [`interview.md`](interview.md) to write `interview-guide.md`.

Done when every `guess` card under **Thinks and feels** and **Hurts**, and every open question in `persona.md`, has a question or a task that would settle it, or is listed at the end of the guide, for the user, under **Not settled by this round**.

Set `status: waiting`. Tell the user what the walk found, worst first, and what to do next. A bug you saw needs no interview: offer it now, as a bug issue from [`issues.md`](issues.md), and put its number on its **Hurts** card.

## Part 2: Interviews

The user runs these with real people: live with `/journey:interview <person>`, which writes the note as they go, or alone from the guide. Three people are enough to start. Tell them to leave notes they write alone uncommitted until they have been checked for private details. Never write a `p` note here or fill in what a person might have said.

## Part 3: Finish

### 6. Bring the interviews in

Read every note, `partial` ones too. If one is still `running`, `/journey:interview` closes it first. If one holds a real name, a phone number or someone's private details, tell the user, and take them out before anything else. If `git log --all -- <note>` shows it was already committed, say that the detail is still in the history: rewriting that is their call.

Go through the notes finding by finding. Each one confirms a card, corrects it, or adds one, and becomes `user` evidence naming who (`user: p1, p3`). What a person did outranks what they said they do. When two people differ, keep both on the card. A card no interview touched keeps the evidence it had. An issue number beside a finding goes on its **Hurts** card.

Done when every finding in every note is on the map or is one you can say why you left out.

### 7. Rank the problems

A problem is a moment that keeps this person from the goal, stated without a solution. Grade each one by what it does to them:

- **P0** stops them
- **P1** slows or misleads them
- **P2** annoys them

How many people hit it does not change the grade; the order below counts them.

Look across the stages before you grade. When three or more **Hurts** cards have one cause, that cause is a problem of its own, with an arrow from each of them: "the day's forms are never marked as sent", not three screens that show it. A card that would still hurt with the cause gone keeps its own problem too.

Then **Often**: 3 daily, 2 weekly, 1 monthly or less.

Order by grade, then Often, then how many people hit it: `user: p1, p3` is two, `app` is none. So a rare problem that stops someone comes before a daily annoyance. Polish that costs the person nothing stays off the list. What rests only on `doc` or `guess` is not a problem yet: it goes under **Find out next**, ungraded, and never becomes an issue.

Done when every problem has its grade, its Often and its evidence, every cause that three or more **Hurts** cards share is a problem, and the check passes.

### 8. Review

Dispatch the `journey:reviewer` agent once with the person's folder path, and nothing about how you reached the map. Check each finding against the files, fix the real ones, and rerun the check.

Set `status: finished` and `date` to today.

### 9. Ideas

Show the user the top problems that have no issue yet, 3 at most, with their grades and evidence. Say which of them are shared causes. Ask whether the grades are right, because one rater is not reliable, and which problems to take further.

If they change a grade against the evidence, quote what speaks against it once, then use theirs and note it on the card as [`map-format.md`](map-format.md) shows. Rank again and rerun the check.

For each problem they pick, follow [`ideas.md`](ideas.md).

Done when each picked problem has its ideas in `ideas.md` and the user's choice under them, even if that is none.

### 10. Issues

Write an issue for each problem they picked, following [`issues.md`](issues.md). Put each issue number on its problem card.

Last, list the docs the interviews proved wrong, each with the line to change. Edit them only when the user says so.

## Refresh

1. **Closed issues first.** For each problem or **Hurts** card whose issue is closed (with `tracker: files`, `status: closed` in the file), walk the steps under the issue's **Check**, or a bug's steps to reproduce. If "done when" is now true, or the bug is gone, change a problem card's first line to `**Solved · P1**`, with its own grade, and take it out of the ranking; give a **Hurts** card the first line `**Solved**`. If not, keep it ranked, say what still happens on the card, and tell the user; reopening the issue is their call.
2. If `walked_on` says "not walked", there is nothing to compare with: do steps 3 and 4, then continue from step 7. Otherwise list what else changed since the last walk: `git diff --stat <commit>..HEAD -- <source>`, with `<commit>` from `persona.md` and `<source>` from `product.md`.
3. Walk again the stages whose screens changed. Update their cards and screenshots in place, keeping card ids and any position the user moved a card to. Set `commit` to what you walked.
4. Keep `user` evidence until a new interview contradicts it. If the screen it was about has changed, add "before <date>" to the card.
5. Continue from step 7.
