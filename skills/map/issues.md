# Issues

Someone opens the issue in a fresh session, with none of this run in view, and hands it to impeccable. So each issue stands alone, holds one problem, and says what is wrong without saying how to fix it. It covers one screen or flow, unless the problem is a cause shared by several stages: then it names every screen the cause shows up on.

Follow the tracker rules in `docs/journeys/product.md`, and search open issues for the same problem first. With `tracker: files`, write the same text to `docs/journeys/<person>/issues/<n>-<slug>.md`, and point the first line at that path. Start the file with `status: open` in frontmatter, and tell the user to set it to `closed` once fixed: a refresh looks for that.

## A UX problem

Title: what goes wrong for them, in one line. Body:

```markdown
> `/impeccable clarify the form signing screen (src/screens/sign-form.tsx). Read issue #123 with gh first, and keep what it says must stay.`

**Who and when**: the parent, stage 3, "the form is due tomorrow"
**Grade**: P1, daily
**Ideas**: docs/journeys/parent/ideas.md, "A half-filled form looks the same as a sent one"

## What happens now

What they do, what the app does, and what it costs them.

## Evidence

- `user`: p1 and p3 stopped here (docs/journeys/parent/interviews/p1.md)
- `app`: busy pass, docs/journeys/parent/screens/3-sign.png

## Must stay

- What works here today, from the map's **Works** cards
- The product's rules that bind this screen

## Done when

What this person can now do that they could not.

## Check

1. The steps to walk, from which starting data
2. What should be true on screen at the end
```

The first line needs the issue's own number: create the issue, then edit it in. Type the command the way `product.md` says this product does.

The command is a hint. Choose it by what is wrong:

| What is wrong                     | Command   |
| --------------------------------- | --------- |
| Words they misread                | `clarify` |
| First use, or an empty screen     | `onboard` |
| Errors, lost connection, odd data | `harden`  |
| Too much at once                  | `distill` |
| They look in the wrong place      | `layout`  |
| The steps or the order do not fit | `shape`   |
| One cause across several stages   | `shape`   |
| The user chose an idea            | `shape`   |

When the user chose an idea, have the command read its section too, and say in it whether what the idea needs has been tested. With no idea chosen, leave the **Ideas** line out.

`shape` only plans. When you choose it, add a line under the command: "Approve its plan, then ask impeccable to build it."

If `product.md` says impeccable is not set up, put `/impeccable init` on a line before it, as the thing to run first.

## A bug

A crash, a wrong number or lost data. No impeccable line and no grade: the steps to reproduce it, what happens, what should, and what it was seen on.

## Before you file it

Read it as someone who has seen nothing else. Every path opens, no interviewee can be recognised, and nothing in it is a design or an idea: those stay behind the link.
