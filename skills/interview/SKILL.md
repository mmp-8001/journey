---
name: interview
description: Run one interview with a real person live in the session, one step at a time, from the guide /journey:map wrote, and save the note as it goes.
argument-hint: <person>
disable-model-invocation: true
allowed-tools: Read(${CLAUDE_PLUGIN_ROOT}/skills/map/**) Edit(docs/journeys/*/interviews/**) Bash(date *) Bash(git status *) Bash(git log *)
---

# Live interview

A real person answers. The user sits with them, says the lines, and types what they said and did. You show one step at a time and write the note.

**The note holds only what the user typed about this person.** Never answer for them, fill a gap, or suggest to the user what they might say. If nobody is there and the user wants to answer in their place, say that this would not be an interview, and stop.

Write to the user in short, plain English. Every line to say aloud, follow-ups too, is in the language `interviews` names in `product.md`, plain and spoken. If the user asks for the lines in another language, translate them and keep them as open as they were. Leave the guide as it is. Words on the app's own screen stay as the app shows them.

## Start

With no argument, ask which person. Read `docs/journeys/product.md`, and `persona.md` and `interview-guide.md` in `docs/journeys/<person>/`. With no guide, say that `/journey:map <person>` writes it, and stop.

If a note in `interviews/` has `status: running`, ask whether to continue with that person or start a new one. To continue, go to the step its `next` names. To start a new one, [close](#close-the-note) the old note first.

Otherwise ask whether the person is there now.

## Prepare

Do this before every interview; if the person is already there, keep it to what the tasks cannot run without.

1. Say who to find and who does not count, from the guide.
2. Go through what the guide says to do before each interview. Run the commands that are safe under **Never** in `product.md`, and check their result. Give the user the steps done by hand one at a time. Reset or load data only on a throwaway copy, proved by the check `product.md` gives, each time. If it already holds data, ask first.
3. Run `date`, and create the note as below. Any permission question then comes now and not in front of the person: tell the user to allow edits for the whole session.
4. Ask the user to keep this screen out of the person's sight: it shows the right endings.

Say what is ready and what is not. Then wait until the user types `start`. If the app does not work, say which tasks are lost and let them choose to go on or to move the interview.

## The note

`docs/journeys/<person>/interviews/p<n>.md`, with the next free number, in the shape of the note template at the end of the guide, under this frontmatter:

```markdown
---
status: running # running | finished | partial
started: 14:05 # when the user typed start
next: talk, question 2 # the first step not done yet
---
```

After every answer, save it and move `next` on before you show anything else. Keep the user's words as they typed them, in their language, with their spelling. Quote marks only around what they typed as a quote.

- Talk and close: under **Said**, with the question's number
- Tasks: under **Did**: the outcome, where they stopped, what they tapped first
- The map: under **Not like the map**
- A step left out: `Not asked: question 3`, or `Not tried: task 2`

## Run it

Take the guide's parts in its order: opening, talk, tasks, map, close. One question, or one task instruction, is one step. Ask permission for notes only: where the guide asks to record sound, leave that out.

Show a step like this, and nothing more:

```
Talk · question 2 of 4 · 9 minutes used

Say:
"Has a client ever not paid you, or not paid it all? Tell me about the last time."

Listen for: whether they asked for it, and how it ended
```

For a task, show **Right ending** and **Watch** in place of **Listen for**. Remind the user once, before the first task, to stay quiet, and to answer a question with "What would you do if I weren't here?" If the notes on a task do not say how it ended, ask that one thing.

After an answer in the talk, say "Saved" and recommend one follow-up: the guide's, or a better one drawn from what was just typed. Give a second only when the answer goes against the map or opens something new. A follow-up asks about something that happened and never offers an answer. After it, show the next step without being asked.

Run `date` as you save. When the talk has used its time in the guide, say so and recommend moving on to the tasks: what people do is stronger evidence. The user decides. After a break, count from when it goes on.

A message that is only one of these words is a command:

- `next`: no follow-up, show the next step
- `skip`: leave this step out, and note it
- `stop`: end here, and go to [close the note](#close-the-note)

If the person wants to stop, that is `stop`. Do not try to keep them.

## Close the note

Once the last step is done or the user stops:

1. **Set the status.** `finished` when every question of the talk was asked or skipped, at least one was answered, and at least one task was tried. Otherwise `partial`: what is in it is still evidence, but it does not count towards the three. Say which it is and why. Remove `next`.
2. **Clear up what is unclear.** Show the whole note. Ask, in one short list, only about what you could not understand. Change it only with what the user remembers; what they do not remember stays as it is.
3. **Take out private details**: names, phone numbers, workplaces, and anything that would let someone recognise the person or someone they spoke of. Say what you took out.
4. **Offer to file a bug** they ran into, as [`issues.md`](${CLAUDE_PLUGIN_ROOT}/skills/map/issues.md) defines one. Search open and closed issues first, and follow the tracker rules in `product.md`. Put the number beside the finding in the note.
5. **Offer to commit** the note, and name the file and the branch. Commit only on a yes, and only that file.
6. **Say what is next**: how many of the 3 interviews are done, and who to look for now, from the guide and who has been asked already. With 3 done, it is `/journey:map <person>`.

Leave the map and the persona alone: `/journey:map` brings the interviews in together, so that one person does not bend the questions for the next.
