# The walk

You use the app as this person would, and write down what happens. It finds where the app is hard to use. It is not a design review: `/impeccable critique` does that.

## Set up

- Start the app as `docs/journeys/product.md` says. If it will not start, tell the user what failed and stop the walk: `walked_on` says "not walked", `commit` stays empty, and the map stays `doc` and `guess`.
- **Reset only a throwaway copy**: an emulator, a fresh browser profile, a local database. Prove it is one with the check `product.md` gives, each time, before the reset. Never reset a real phone, a shared server or anything live. If the copy already holds data, ask first.
- Invent every name, number and address. Send no real message and make no real payment: look at the last screen before it, and go back. What you could not reach stays `doc`.

## Three passes

Walk every stage that touches the app, in order, in each pass. Reset before each run of the first-time setup, and before loading the busy month.

1. **Empty**: a first day. If there is a first-time setup, go through it twice, once answering and once skipping all it lets you skip.
2. **Busy**: an ordinary month, as `product.md` says to load it. Give it the mess of real use: things half done, late, missing and overdue, with dates counted back from today. Then compare what is on screen with what you loaded, in case some of it was dropped.
3. **Offline**: the connection drops in the middle of a task, then comes back. Save something, and close and reopen the app. Restore the connection afterwards, whatever happened.

## At each stage

Read the persona first, then stay in it. Before touching a screen, say what this person expects to find and where they would tap. Then do that, even when you know a better way: a wrong tap of theirs is a finding. Tap by label, one tap at a time, and look at the screen after each.

Note:

- **Outcome**: got through, with friction, got partway, or gave up
- **Taps**, and how many things they had to type
- What they expected that was not there, and any word they would not use
- What worked well
- Whether the persona's **Leaves over** or **Gives it** would have ended it there

Keep one screenshot per stage, from the pass that shows it best, as `screens/<stage number>-<slug>.png`. Look at each one before you use it.

A crash, a wrong number or lost data is a bug. Reproduce it once, and note the steps.
