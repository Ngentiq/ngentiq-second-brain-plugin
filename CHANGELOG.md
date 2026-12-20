<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Changelog

Each version of the plugin `ngentiq-second-brain` has one section.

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
