<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# ngentiq second brain

The ngentiq second brain turns what you tell your AI assistant into notes, decisions and tasks. Keep them in a local Markdown folder or share them with your team in the ngentiq hive.

[Choose your client and install the second brain](https://ngentiq.com/products/second-brain#install)

## Supported clients

| Client | How to get started | What you need |
|---|---|---|
| Claude Code | [Add the marketplace](#install-in-claude-code) | Git |
| Claude Desktop | [Add the plugin](#install-in-claude-desktop) | A connected folder for local notes or a hive connector |
| Antigravity | [Register the plugin](#install-in-antigravity-codex-or-grok-build) | Git and Node.js |
| Codex | [Install the skills](#install-in-antigravity-codex-or-grok-build) | Git and Node.js |
| Grok Build (Cursor) | [Install the Cursor skills](#install-in-antigravity-codex-or-grok-build) | Git and Node.js |
| Grok Bot | [Connect through MCP](#using-the-ngentiq-hive-as-the-store) | Access to the ngentiq hive |

The first five clients run the skills. Grok Bot connects through MCP and has no installer command.

This repository is a Claude plugin marketplace with one plugin, `ngentiq-second-brain`. It is open source under the Apache License 2.0.

## What it keeps

Your notes live in a Store. A Store is a folder of Markdown files on your machine, which Obsidian can open, or the ngentiq hive, a shared knowledge system that your assistant reaches through MCP. You choose one when you run setup.

The notes have a few kinds:

- An Entry is the exact text you gave in one capture, your whole message. The plugin never edits it afterwards. Your answers to its questions about the capture are recorded beneath it, and last the result.
- An Item is something to follow up, with an owner and usually a due date.
- A Decision is something that was decided.
- An Appointment is something that takes place on a date, usually at a time, such as a meeting or a call.
- A Person is someone named in what you captured.
- An Area is an area of responsibility that you name, such as a team or a project.
- A Clarifying question is something the plugin could not work out and has asked you.
- A Property is a named value on a note, such as a due date.

## The seven skills

Say the words in the second column, or your own words that mean the same.

| Skill | What you say | What it does |
|---|---|---|
| `nq-sb-setup` | "Set up my second brain" | Asks which Store and which folder to use, your name, your time zone and your first Areas, and writes the settings. It reads the date and time in your time zone and asks you to confirm they match your clock before it writes anything. Run again, it adds an Area or changes the time zone. |
| `nq-sb-capture` | "Capture this" and then the text | Saves your whole message as an Entry, adds the Items, Decisions and Appointments the text supports, and records a Clarifying question for anything the text does not say. Each answer you give is recorded in the Entry, and the result is written there once nothing is open. |
| `nq-sb-clarify` | "What questions are waiting for me?" | Finishes any Entry a capture left unorganized, then asks the open Clarifying questions one at a time, applies your answers and records each one in its Entry. |
| `nq-sb-due` | "What is due?" or "What is on my agenda today?" | Shows in the conversation the day's Appointments, what is overdue, what is due today and which Items need a date. When you ask, it closes an Item, sets a date or changes an owner, and cancels or moves an Appointment. |
| `nq-sb-daily-list` | "Write today's Daily list" | Writes one note for today with the day's Appointments, what is overdue, what is due, the Items that need a date and the open Clarifying questions. |
| `nq-sb-reflect` | "Reflect on what I captured" | Proposes Themes that recur and lists Items that have stalled. It drafts a Position when you ask for one. It writes a Theme or a Position only when you approve it. |
| `nq-sb-health` | "Check my second brain's health" | Checks the notes for broken links, changed Entries, notes in the wrong place and other faults. It reports first and repairs only what you approve. |

Nothing runs on its own. The skills act only when you ask in a conversation. There are no reminders and no schedules, and nothing notifies you before an Appointment starts. The plugin reads no calendar of another program. To add an Appointment, capture it, for example "Capture this: dentist on Tuesday at 3 pm". One Appointment is on one date, so a meeting that repeats is added once for each date you name.

## Install in Claude Code

Claude Code clones this repository with git, so git must be on your machine. You need no GitHub account.

In a Claude Code session, add the marketplace and install the plugin:

```text
/plugin marketplace add Ngentiq/ngentiq-second-brain-plugin
/plugin install ngentiq-second-brain@ngentiq-second-brain
```

From a shell, the same two steps are:

```bash
claude plugin marketplace add Ngentiq/ngentiq-second-brain-plugin
```

```bash
claude plugin install ngentiq-second-brain@ngentiq-second-brain
```

On Claude Code 2.1.275 or later, one command in a session does both:

```text
/plugin install ngentiq-second-brain --marketplace Ngentiq/ngentiq-second-brain-plugin
```

Before Claude Code 2.1.339 the second step asks where to install the plugin. Choose the scope you want.

When the install ends, start a new session or run `/reload-plugins`. Type `/` and look for `/ngentiq-second-brain:nq-sb-setup`, or run `claude plugin list` in a shell to see the plugin and its version.

## Install in Claude Desktop

The names of the menus may differ in your version of the app.

1. Open Customize, then Plugins. When the sidebar shows Plugins, select that.
2. Select Add, then Add marketplace.
3. Enter `Ngentiq/ngentiq-second-brain-plugin`. The address `https://github.com/Ngentiq/ngentiq-second-brain-plugin` works too.
4. Open the plugin `ngentiq-second-brain` in the marketplace and select Add. Adding the marketplace does not add the plugin.

Claude's own page on plugins covers the same steps: https://claude.com/docs/plugins/overview

A plugin you add in Claude Desktop is saved to your Claude account, so Claude Code 2.1.273 or later can load it too the next time you start a session signed in to that account.

## Install in Antigravity, Codex or Grok Build

Run the following command once in your workspace. Keep the clone in place. Then run the command for your client in the same workspace. Add `--global` to install for your whole account.

```bash
git clone https://github.com/Ngentiq/ngentiq-second-brain-plugin.git
```

### Install in Antigravity

Register the plugin with Antigravity.

```bash
node ngentiq-second-brain-plugin/install.mjs antigravity
```

### Install in Codex

Install the seven skills in `.agents/skills/` for this workspace.

```bash
node ngentiq-second-brain-plugin/install.mjs codex
```

### Install in Grok Build (Cursor)

Install the seven skills in `.cursor/skills/` for this workspace.

```bash
node ngentiq-second-brain-plugin/install.mjs grok
```

## First use

In a client with the skills installed, say "set up my second brain". This runs `nq-sb-setup`. It asks which Store you want, then your name, your time zone and your first Areas, and ends by offering your first capture. After your time zone it shows you the date and time it reads in that zone and asks whether they match your clock. It writes nothing until you confirm.

For a folder Store, setup asks you to open or connect the folder that holds your notes when the conversation has none. If that folder already holds notes, the plugin creates a folder of its own inside it and leaves your other notes unread and untouched. Setup offers the name `Second Brain` for it.

Obsidian is optional. The notes are plain Markdown files, and Obsidian can open the folder as a vault.

## Using the ngentiq hive as the Store

A second brain keeps its notes in one Store. To keep them in the ngentiq hive:

1. Add the hive to your AI client as an MCP connector. Whoever runs your hive gives you its address. The plugin and this repository name no hive address. For Claude, follow the [custom connector instructions](https://claude.com/docs/connectors/custom/add-unlisted).
2. In a client with the skills installed, start a new conversation and say "set up my second brain". When setup asks which Store, choose the ngentiq hive.

The hive knows who you are from your sign-in, and the plugin asks it. Setup saves your settings as a note in the hive under your Member id, so the conversation needs no folder. Every client you sign in from finds the same settings, and you run setup once. The hive must offer its `who_am_i` tool. A hive without it cannot hold a second brain, and a skill says so and stops.

Several people may use one hive. Each signs in as their own Member, runs setup once and has settings of their own. The notes are shared, and "what is due" tells each person which Items are theirs. Each person's own Person note carries their Member id, so it belongs to one Member and nobody else can take it as theirs.

These points differ from a folder Store:

- The hive finds notes by type, by title, by link and by the value of a Property. Above about 100 notes to read, a skill says how many there are and asks before it goes on.
- An Entry in the hive has no seal, so a later change to its text cannot be detected. A folder Store seals each Entry.
- The hive holds one note under a title across the whole hive, whoever wrote it.
- The hive may hold notes that the plugin did not write. The plugin never changes a note without its own `id` Property.

## Where your notes are kept

In a folder Store, your notes are files in the folder you chose. In the hive Store, they are notes in the hive you connected, and anyone who can reach that hive can read and change them.

Your model provider processes what you capture under the terms of your plan.

## Using local folders and the hive in Claude

- Claude Code works on a folder directly, or on a hive.
- In Claude Desktop, a hive Store needs only the hive MCP connector and no folder connected, so it works in a plain chat conversation as well as a Cowork task. A folder Store needs a conversation that has the notes folder connected, which covers a Cowork task and the conversation in which chat and Cowork are one. A plain chat on an account where chat and Cowork are still separate cannot reach a folder on your machine and does not support a folder Store.
- Claude Code loads a `CLAUDE.md` from the notes folder and from every folder above it. In a test, a rule in such a file added a line to every note the plugin wrote. The skills are told to leave such additions out, and a folder with no `CLAUDE.md` above it avoids the question.

## Updating

For Antigravity, Codex and Grok Build, pull the latest changes in the clone. Run your client's installer again in the original workspace with the same scope.

In Claude Code, auto-update is off by default for a marketplace you add yourself. Update by hand:

```bash
claude plugin update ngentiq-second-brain@ngentiq-second-brain
```

In a session you can also run `/plugin`, go to the Marketplaces tab, select this marketplace and choose Update marketplace. The same tab turns auto-update on.

In Claude Desktop, select Check for updates on the marketplace. For a marketplace you added from github.com, you can turn on Sync automatically.

The settings record which layout your notes were written for. If a later version changes the layout, a skill says so and stops. This version cannot move notes from one layout to another.

## Reporting a defect

Open an issue in this repository's GitHub issues: https://github.com/Ngentiq/ngentiq-second-brain-plugin/issues. Say which client you use, which skill you ran and what you said. Leave your notes and anything personal out of the issue.

## License

Every file in this repository is under the Apache License 2.0, whatever the notice line in the file says. The full text is in `LICENSE`, and `NOTICE` names Ngentiq LLC as the copyright holder. The folder of the installed plugin holds `LICENSE` and `NOTICE` too. The ngentiq names are trademarks of Ngentiq LLC, and the license gives no right to use them. The other authors' material this repository holds is listed in `THIRD-PARTY-NOTICES.md`. The changes in each version are in `CHANGELOG.md`.
