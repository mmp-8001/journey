---
name: next
description: Say where this project's journey maps stand and the one thing to do next, for every person mapped. Use when the user asks what to do now with a journey, a map or its interviews, or comes back to one after a break.
argument-hint: "[person]"
allowed-tools: Read(${CLAUDE_PLUGIN_ROOT}/skills/map/**) Bash(git status *) Bash(git log *) Bash(git diff *) Bash(gh issue list *) Bash(gh issue view *) Bash(gh pr list *)
---

# What next

Find where each journey stands and name **one** next step. Reading comes first: change nothing until the user agrees to the step you offer.

The mapping itself belongs to `/journey:map` and the live interview to `/journey:interview`, which only the user can start. When one of them is the next step, give them the command to type. Do not do their steps here.

## Read the state

Take every folder under `docs/journeys/` that holds a `persona.md`, or only the person given. If there is none, say that `/journey:map <person>` starts one, and stop.

Run each `git` and `gh` command on its own, from the repo root: no `cd`, pipe or chain, which would need the user's permission. Read files with the file tools.

For each person:

- **Status**: `status`, `commit` and `walked_on` in `persona.md`. `tracker` and `source` are in `docs/journeys/product.md`.
- **Interviews**: how many `interviews/p<n>.md` there are. One with `status: running` or `status: partial` in its frontmatter does not count; say so if there is one. `t<n>.md` notes are tickets or reviews and do not count.
- **Saved**: `git status --short -uall`, for the journey files and for app code.
- **Issues**: the state of every issue number on a card in `map.canvas`. With `tracker: files`, read `status` in `issues/` instead. For an open one, look for a fix that is not merged yet: `gh pr list`, and `git log --all --oneline --grep "#<n>"`. If `gh` fails, say the issues were not checked and go on.
- **Bugs with no issue**: **Hurts** cards (`s<stage>-hurts-<n>`) with `app` evidence and no number that are bugs as [`issues.md`](${CLAUDE_PLUGIN_ROOT}/skills/map/issues.md) defines them. Search open and closed issues (`gh issue list --state all --search`) before you call one unfiled. A card that is only awkward is a UX problem: it waits for the interviews.
- **App changed**: `git diff --stat <commit>..HEAD -- <source>`.

## Choose the step

The first line that is true is the one to do now. The others that are true go under **Later**.

1. **An interview note still `running`.** `/journey:interview <person>` continues it or closes it.
2. **Interview notes not committed.** Offer to check them for names, phone numbers and private details. They are not committed before that.
3. **Journey files not committed.** Offer to commit them. If the change only records a fix whose code is not committed either, the two belong together: use line 4.
4. **A card and its issue disagree**, such as a card marked fixed while the issue is open. If the fix is in uncommitted app code, the step is to finish it. Name the branch. Never commit app code. Leave other uncommitted app code out of the answer.
5. **`draft`, or 3 or more `p` notes that count and the map does not cite yet.** `/journey:map <person>`.
6. **Bugs.** First offer to file the ones with no issue, worst first. Then name the open bug issues to fix; for one already fixed on another branch or pull request, the step is to merge it.
7. **`waiting`, fewer than 3 `p` notes that count.** The next interview, [below](#the-next-interview).
8. **`finished`.** The open issues, by grade; the first line of each is the command to paste. With none open and the app changed, `/journey:map <person>` refreshes the map.

If no line is true, say the journey is up to date.

## Answer

Plain English, in the user's terms: no step or part numbers, no card ids. One block for each person, then, if there are several, which person to start with and why.

```markdown
**<person>**: <where it stands>, <n> of 3 interviews
**Do this now**: <one step, and why it comes first>
**Later**: <the rest, a few words each>
```

If the step is small enough to do here (checking notes, committing journey files, filing bugs), end by asking to do it, and name exactly what would change: the files and the branch, or each issue's title. File bugs by the **A bug** section of `issues.md` and the tracker rules in `product.md`, then put each number on its card, and check the map as `/journey:map` does:

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/map/check-map.mjs" docs/journeys/<person>
```

## The next interview

When this is the step to do now, or the user asks for help with it, take from `interview-guide.md`:

- who to find, and who does not count
- a short invitation to send, in the interview language: how long it takes, that the app is tested and not them, and that no names are written down. Show it in the chat and do not save it
- the command for the day, `/journey:interview <person>`: it prepares the app, shows one step at a time and saves the note. Say how long before the person arrives to start it

If they cannot find three people:

- **1 or 2 notes**: `/journey:map <person>` can finish early if they say so. Fewer people make a weaker ranking.
- **No notes**: only bugs can move forward, and real tickets or reviews if there are any. A ranking now would be guesses.

Never play the person, write a `p` note or make up an answer.
