# journey

A Claude Code plugin. `/journey:map <person>` maps how one person reaches one goal through your product, on an Obsidian canvas. It walks the running app, writes the interview guide, brings your interview notes in, offers ideas for the problems you pick, and ends in a few ranked issues you can hand to [impeccable](https://impeccable.style/docs/).

`/journey:interview <person>` runs one interview live: a real person answers, you type, and it shows the next question, suggests a follow-up and saves the note after every step.

Lost your place? `/journey:next` says where each map stands and the one thing to do next.

## Install

```sh
claude plugin marketplace add mmp-8001/journey
claude plugin install journey@journey
```

There is no version number, so every commit is an update:

```sh
claude plugin marketplace update journey && claude plugin update journey@journey
```

## What stays in the product's repo

`docs/journeys/product.md` says how that product is started, reset and tested. The first run writes it. Each person gets a folder beside it with their map, screenshots, interview notes and ideas. Nothing about a product is kept here.

## Change it

```sh
node --test skills/map/
claude plugin validate .
claude --plugin-dir .
```
