# journey

**Find where real people get stuck in your app, with evidence for every claim, and end with a ranked list of issues.**

Ask an AI for a user journey map and it will make one up. This Claude Code plugin has to show where each claim came from. It uses your running app the way one person would, helps you interview real people, and puts what it finds on an [Obsidian](https://obsidian.md) canvas.

Every claim on the map is marked with its evidence:

| Evidence | Means |
| --- | --- |
| 🟢 `user` | A real person said it or did it |
| 🔵 `app` | Claude saw it in the running app |
| 🟡 `doc` | Your docs claim it; nobody has confirmed it |
| 🔴 `guess` | Nobody has shown it yet |

Only `user` and `app` evidence can become a ranked problem. A script checks that, and refuses a map that breaks the rule. A problem looks like this:

```
1 · P1 · Often 3
A half-filled form looks the same as a sent one, so the school never gets it.
#123

— user: p1, p3
```

## Install

In your terminal:

```sh
claude plugin marketplace add mmp-8001/journey
claude plugin install journey@journey
```

You need:

- [Claude Code](https://claude.com/claude-code) and Node.js
- **A way for Claude to use your app**, such as a browser tool for a web app or an Android emulator for a mobile one. Without it you still get a map, but only from your docs and guesses.
- Obsidian, or another app that opens [JSON Canvas](https://jsoncanvas.org) files, to see the map

Optional:

- The `gh` CLI, to file issues on GitHub. Without it, issues can be kept as files in your repo.
- [impeccable](https://impeccable.style/docs/), to design the fixes. Each UX issue starts with an impeccable command to paste, and the rest of it makes sense without one.

## Quick start

Open Claude Code in your product's repo and name one kind of person who uses it:

```
/journey:map freelancer
```

1. **Draft.** You agree on the person's goal and the stages of their journey. Claude then uses the app as they would: on a first day, in a busy month, and offline. You get a map with screenshots, the bugs it ran into, and an interview guide.
2. **Interview.** Talk to three people, about 30 minutes each. `/journey:interview freelancer` shows you one question at a time, suggests follow-ups and saves your notes. Claude never makes up an answer.
3. **Finish.** Run `/journey:map freelancer` again. It brings the interviews in, ranks the problems, offers ideas for the ones you pick, and writes the issues.

| Command | Does |
| --- | --- |
| `/journey:map <person>` | Starts, finishes or refreshes a map |
| `/journey:interview <person>` | Runs one interview live |
| `/journey:next` | Says where each map stands and the one thing to do next |

## What it puts in your repo

Everything goes in `docs/journeys/`:

- `product.md` says how your app is started, reset and tested, and what a walk must never do. The first run writes it and shows it to you before the walk. Set the interview language here.
- Each person gets a folder with their map, screenshots, interview notes and ideas.

Interview notes are about real people. Claude takes out names and private details, but read each note yourself before you commit it, above all in a public repo.

## Update

There is no version number, so every commit is an update:

```sh
claude plugin marketplace update journey && claude plugin update journey@journey
```

## Contribute

[Issues](https://github.com/mmp-8001/journey/issues) and pull requests are welcome. To work on the plugin, run these from its folder:

```sh
node --test skills/map/
claude plugin validate .
claude --plugin-dir .
```

[MIT license](LICENSE)
