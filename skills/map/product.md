# `docs/journeys/product.md`

The one file that makes this skill fit a product. Write it once, from the repo: README, agent docs, package scripts, compose files, seeders. Try what you write down where trying is safe. Ask the user only what the repo cannot answer, in one round. Correct it whenever a run proves it wrong.

```markdown
---
vault: docs # the folder opened in Obsidian, from the repo root; "." for the root
tracker: github # github, or files
interviews: Spanish # the language people are interviewed in
source: src # what to diff on a refresh
---

# <Product>

**Docs to read**: glossary, product, requirements, decisions
**Impeccable**: where PRODUCT.md is and how the command is typed here, or "not set up"
**Tracker rules**: the doc that says how issues are filed here, and the label for new ones

## Start the app

The commands, the device or address, and how you know it is up.

## Reset it

How to get back to a first day, and how to tell it is a throwaway copy before doing it.

## Test data

How to load a busy month: a seeder, an import, a restore file, and how to remake it with fresh dates.

## Never

What a walk must not do here: real messages, real payments, a real person's data.
```

`vault`: an existing `.obsidian/` folder settles it. Otherwise pick `docs`, because a vault that holds `node_modules` is slow to open. Add `<vault>/.obsidian/` to `.gitignore` if git does not ignore it yet.

Show the user the finished file before the first walk. They know what is not safe to reset.
