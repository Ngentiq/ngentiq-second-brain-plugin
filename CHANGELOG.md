<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Changelog

Each version of the plugin `ngentiq-second-brain` has one section.

## 0.1.4

- On a hive, a step that reads several notes reads them in batches of up to 50 with the hive's tool `read_notes`, in place of one `read_note` call for each note. This covers what is due, your Appointments, the Daily list, the health check and every lookup that reads the notes of a type.
- Such a read asks for the links of a note only when the step needs them, as the health check does to find broken links.
- With `read_notes`, a lookup asks before it reads more than about 250 notes, up from about 100, and no longer says that a smaller read takes longer.
- On a hive from before `read_notes`, the skills read one note at a time as before.

## 0.1.3

- Setup onboards you by example in place of the interview and the first capture. It says first that this is your onboarding, asks for one real thing on your mind, keeps it in your exact words, asks about what it leaves open, sorts it into an Area you approve and shows the links. After each part it says what it did and that it always does it. It does this once more, shorter. You can skip it or stop it.
- Setup no longer asks you to describe yourself or to list what you look after.
- Run again, setup offers the onboarding in place of the interview.
- On a hive, setup says that you use two products once it is settled which hive holds your second brain, and before any other question.
- `GUIDE.md` has the client compare the text of each saved file with the fetched one, and says which difference in a `SKILL.md` frontmatter is fine.

## 0.1.2

- Setup speaks in plain words and names each of the second brain's terms once, when the thing is created or shown.
- Setup asks where your notes live only when both a folder and a hive are connected, and asks for a city in place of a named time zone.
- Setup offers an interview about what you look after, which you can skip. It keeps each answer in your exact words, proposes Areas from them and adds the ones you approve.
- Setup ends by guiding one first capture.
- On a hive, setup says first that you use two products, and who can read the notes.
- Setup writes the settings before it asks about Areas, so your words are saved as soon as you give them.
- Added `GUIDE.md`, the helper guide for an AI client with no installer, such as Grok Bot.

## 0.1.1

- Added Antigravity (`plugin.json`), Codex (`.codex-plugin/plugin.json`) and Grok Build / Cursor (`.cursor-plugin/plugin.json`) manifests alongside `.claude-plugin/plugin.json`.
- Moved the plugin files to the repository root (`./`) to match the ngentiq harness layout, and added `install.mjs` for one-command installation into Antigravity, Codex and Grok Build (Cursor).

## 0.1.0

The first public version, under the Apache License 2.0.

- Seven skills: `nq-sb-setup`, `nq-sb-capture`, `nq-sb-clarify`, `nq-sb-due`, `nq-sb-daily-list`, `nq-sb-reflect` and `nq-sb-health`.
- Two Stores: a folder of Markdown files, which Obsidian can open, and the ngentiq hive.
- A marketplace with this one plugin, installable in Claude Code and in Claude Desktop from this repository.
