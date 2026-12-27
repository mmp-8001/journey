# Issues

Someone opens the issue in a fresh session, with none of this run in view, and hands it to impeccable. So each issue stands alone, holds one problem on one screen or flow, and says what is wrong without saying how to fix it.

Follow the tracker rules in `docs/journeys/product.md`, and search open issues for the same problem first. With `tracker: files`, write the same text to `docs/journeys/<person>/issues/<n>-<slug>.md`, and point the first line at that path.

## A UX problem

Title: what goes wrong for them, in one line. Body:

```markdown
> `/impeccable clarify the appointment amount screen (apps/front/src/screens/appointment-amount.tsx). Read issue #123 with gh first, and keep what it says must stay.`

**Who and when**: the nail artist, stage 5, "a client leaves without paying"
**Grade**: P1, daily

## What happens now

What they do, what the app does, and what it costs them.

## Evidence

- `user`: p1 and p3 stopped here (docs/journeys/nail-artist/interviews/p1.md)
- `app`: busy pass, docs/journeys/nail-artist/screens/5-pay.png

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

`shape` only plans. When you choose it, add a line under the command: "Approve its plan, then ask impeccable to build it."

If `product.md` says impeccable is not set up, put `/impeccable init` on a line before it, as the thing to run first.

## A bug

A crash, a wrong number or lost data. No impeccable line and no grade: the steps to reproduce it, what happens, what should, and what it was seen on.

## Before you file it

Read it as someone who has seen nothing else. Every path opens, no interviewee can be recognised, and nothing in it is a design.
