---
name: nq-sb-clarify
description: Brings back a second brain's unfinished work, which is the Entries not yet organized and the open Clarifying questions, and finishes what the person's answers allow. Use when the person wants to answer the questions waiting for them, asks what the second brain still needs from them, or returns after a capture was cut short. It does not list Items that are due.
---

<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# nq-sb-clarify

The skill finds the Entries that are still `captured` and the open Clarifying questions. It organizes the Entries first, then asks the questions one at a time and applies each answer. Each answer is recorded in the Entry it clarifies, beneath the text, and the result is written there once no question about the Entry is open. It never changes the text of an Entry, never adds an Item, a Decision, an Appointment or a Person from a guess, and loses nothing when the person stops.

## Prerequisites

1. Read `rules/find-notes.md` beside this file and follow it. It finds the second brain and its settings.
2. Read `rules/guard-entry.md` beside this file.
3. Read the reference file of the Store that `store` names, beside this file: `stores/obsidian.md` or `stores/hive.md`. Read only that one. It is "the Store's reference file" in every step, and it says how to find notes by a Property's value.

## Steps

### Step 1: Count the unfinished work

Find the Entries whose state is `captured`, and the Clarifying questions whose state is `open`, with the lookups in the Store's reference file. Count them from what the lookups give. Read no note that those lookups do not read themselves.

Tell the person how many Entries are not yet organized and how many Clarifying questions are open. When both counts are zero, say so and stop.

Done when the person has been told both counts, or told that nothing is waiting.

### Step 2: Organize the Entries not yet organized

Take the Entries whose state is `captured`, oldest first by their `created`. For each one, follow `rules/organize.md` beside this file. It reads the Entry once, adds the Items, Decisions and Appointments the text supports, links them, records a Clarifying question for each thing it cannot work out, and marks the Entry organized. Each note it adds takes its time from the clock, as `rules/read-time.md` says. The Entry's text stays as it is.

Tell the person, after each Entry, what you added and which Clarifying questions you recorded. Those questions join the open ones.

Done when no Entry has the state `captured`, except one the person asked to leave.

### Step 3: Ask the open Clarifying questions

Take the open Clarifying questions, oldest first by their `created`. Follow `rules/ask-never-guess.md` and `rules/apply-answers.md` beside this file. Say how many there are and offer to take the answers together. Otherwise ask them one at a time. Read each question only when its turn comes, and show the part of its Entry that it concerns, as `rules/apply-answers.md` says. Read each Entry at most once in this conversation. Apply each answer before the next question.

The person may stop at any point. Everything answered so far is kept, and the rest stay open. An answer of "I don't know" keeps its question open, and you do not ask it again in this conversation.

Done when every open Clarifying question is answered, or the person has stopped or said they do not know, and the answers given are applied. Each answer is recorded in its Entry, and each Entry with no open question left holds its result.

### Step 4: Give the account

Tell the person, briefly:

- the Entries you organized, by name;
- each note added or changed, by its type and title, with the owner of each Item and Decision;
- each date you worked out, with the words it came from;
- the Clarifying questions answered;
- the Clarifying questions still open, and the Entries they belong to.

Say that open questions are kept and that this skill brings them back.

Done when the account lists everything finished in this session and everything still open.

## Constraints

- **Entries first.** Entries not yet organized are organized before any question is asked.
- **The text is exact.** The text of an Entry is never changed, whoever asks.
- **Answers go with the capture.** An answer is recorded beneath the text of the Entry it clarifies, in the person's words, and not in the question.
- **Ask, never guess.** A missing date or an unknown name is asked about, and "I don't know" is an answer that keeps the question open.
- **One at a time.** Questions come one by one, oldest first, with the part of the Entry they concern, unless the person asks to answer several together.
- **Read little.** Count from the lookups, read a note only when its turn comes, and read each Entry once. In some clients every read is a copy of the file, and in some Stores every read is a call.
- **No credential is recorded.** An answer that holds one is not written, and the person is asked for it again without it.
- **Nothing is lost.** The person may stop at any point, and every answer given is applied before the skill ends.
- **Organized has one meaning.** An Entry is organized when each of its parts has a note or a Clarifying question. An open question can still block part of it.
