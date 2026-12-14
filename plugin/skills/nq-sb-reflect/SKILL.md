---
name: nq-sb-reflect
description: Looks across the Entries, Items and Decisions of a second brain for what recurs and proposes it as Themes, lists Items that have stalled, and drafts a Position when the person names Themes to rest it on. It writes nothing until the person approves. Use it when the person asks to reflect, to find Themes or what keeps coming up in what they captured, to see which Items have stalled, or to draft a Position.
---

<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# nq-sb-reflect

This skill reads the Entries, Items and Decisions of a range, proposes the Themes that recur in them, lists the Items that have stalled, and drafts a Position when the person asks for one. It writes a Theme, a Position or a change to an Item only after the person approves that one thing. It never writes into an Entry and never states a recurrence the notes do not show.

## Prerequisites

1. Read `rules/find-notes.md` beside this file and follow it. It finds the second brain and its settings.
2. Read the reference file of the Store that `store` names, beside this file: `stores/obsidian.md` or `stores/hive.md`. Read only that one. It is "the Store's reference file" in every step, and it says how each operation is done in that Store.
3. Read `rules/read-time.md` beside this file. This skill works out dates from the clock and never from memory.

## Steps

### Step 1: Agree the range and the bars

When the person asked only for a Position, go straight to Step 6. Steps 2 to 5 do not run.

1. Read the clock as `rules/read-time.md` says. Today's date is the date part.
2. Propose a range.
   - The person may name dates or an Area. Use what they name.
   - Otherwise, when a Theme exists, start at the date of the newest Theme's `created`. Find the Themes with "Find things of a type" in the Store's reference file.
   - Otherwise start 30 days before today. Work that date out with the commands in section 4 of `rules/read-time.md`.
   - The range ends today.
3. Set the bars. Use another number only when the person gives one.

   | Bar | Default |
   |---|---|
   | A Theme | Three separate Entries, within 14 days of each other |
   | A stalled Item with a due date | More than 14 days overdue |
   | A stalled Item with no due date | Open for more than 30 days |

4. Tell the person the range, the Area if one was named, and the bars. Say that no earlier run leaves a trace, so the range is a proposal, and that something they turned down in an earlier conversation may be proposed again. Ask them to confirm the range or change it, and wait for the answer.

Done when the person has confirmed a start date, an end date, an optional Area and the bars, or the request was only for a Position.

### Step 2: Count the notes and read them

1. Find the Entries, the Items and the Decisions whose `created` falls in the range, with "Find things in a date range" in the Store's reference file, once for each of the three types. Do not read them yet.
2. When an Area was named, find what links to that Area with "Find what links to a thing", and keep only the notes that both searches return.
3. Say how many of each type are in the range.
4. If the range holds more than 100 notes, say so and ask the person to narrow it by Area or by dates. Wait for the answer and go back to point 1. Do not read a part of the range and call it the range.
5. Where the Store's reference file sends a lookup "The slower way", follow it, and stop when it says to stop.
6. Read each note in the range, with "Read a thing". When reading takes long, say so.

Done when you have read every note you counted, and you can say how many that was.

### Step 3: Find what recurs

Follow `recurrence.md` beside this file. It sets what counts as the same thing recurring, how the bar is counted in separate Entries, how to match an existing Theme, and what a proposal shows.

Done when you hold a list of proposals, each with a title, one sentence, and the link and a short quote from every note it appeared in, and each proposal is either new or an addition to a named existing Theme. The list may be empty.

### Step 4: Take each proposal to the person

Show the proposals one at a time, and wait for an answer to each.

1. For a new Theme, show the title, the sentence, every link with its quote, and how many separate Entries it rests on. Ask whether to approve, change or reject it.
2. For an addition to an existing Theme, show the Theme's name and only the new links. Ask the same.
3. On a change, apply what the person says to the title, the sentence or the links, show the result and ask again.
4. On approval, write it. For a new Theme, add a Theme note as "Add a thing" in the Store's reference file says, with the sentence as its body and a link to every note it appeared in as its `source`. For an addition, add the new links to the `source` of the existing Theme, as "Change a thing" and "Link two things" say. Check that each link's target exists first.
5. On rejection, write nothing and keep no note. Do not offer the same proposal again in this conversation.

When no proposal met the bar, say so, and write nothing.

Done when the person has answered every proposal, and each approved one is written and read back.

### Step 5: List the stalled Items

1. Find the open Items, as "Find open Items with their dates and owners" in the Store's reference file says, with today's date. Each line gives the Item's day count and its `created`.
2. Keep an open Item whose day count is below zero by more than the overdue bar. With the default, that is a count of -15 or lower.
3. For the open Items with no `due`, get the days since each was created with the command for several dates in section 4 of `rules/read-time.md`, in one run, from the date part of each `created`. A count below zero is that many days ago. Keep those older than the age bar. With the default, that is a count of -31 or lower.
4. Leave out an Item whose `due` is not readable as a date, and say how many there are. `nq-sb-due` shows them.
5. Show the list in one table with the Item's name, owner, due date or "no date", and how many days it is overdue or old. Say how many there are. This list is shown and never stored.
6. For each Item, ask whether to close it, give it a new date or leave it. Take them one at a time, or in a group when the person says so.
7. To close an Item, set its state to closed and `closed` to today's date. To give a date, ask for the date and set `due` to it, with no time. Never choose a date for the person. Use "Change a thing" in the Store's reference file.

Done when the person has chosen for each Item on the list, and each close or new date is written and read back.

### Step 6: Draft a Position, only when asked

Run this step only when the person has asked for a Position in this conversation. Never offer one, and never propose one.

1. Ask which Themes it rests on, when the person has not named them. Check that each exists, with "Find a note by name" in the Store's reference file, and read it. Use only Themes that exist or that the person approved in Step 4.
2. Ask for the stance in the person's own words, when they gave none. Never invent one. If they give none, write nothing and say so.
3. Draft the Position in the person's words as far as they gave any. Add nothing they did not say. Give it a short title that is free as a name, as "Names" in the Store's reference file says.
4. Show the title, the draft and the Themes it rests on. Ask whether to approve, change or reject it, and repeat on a change.
5. On approval, follow `rules/capture-first.md` beside this file for the message that gave the stance. Then read the clock and add a Position note as "Add a thing" says, with the draft as its body and a link to each Theme and to that Entry as its `source`. On rejection, write nothing.

Done when the person approved or rejected the draft, and an approved Position is written and read back, or no Position was asked for.

### Step 7: Say what was written and what was left

Tell the person in a short table or list:

- The range and how many notes you read, when Steps 2 to 5 ran.
- Each Theme written, each Theme extended, and each proposal rejected or left.
- Each Item closed, given a new date or left.
- The Position written or rejected, when one was asked for.

Done when the person has seen each part that applies.

## Constraints

- **Write only what the person approved.** A Theme, a Position or a change to an Item is written only after the person approved that one thing in this conversation.
- **Never write into an Entry.** Follow `rules/guard-entry.md`. An Entry is read here and never changed, and a Theme links to it without touching it.
- **Capture first.** Words of the person's that hold more than a choice, such as the stance for a Position or the reason an Item is closed, are saved as a new Entry before the write they lead to, as `rules/capture-first.md` beside this file says.
- **Never invent a recurrence.** Each link in a proposal is a note you read, and each shows the recurrence. Fewer separate Entries than the bar means no new Theme.
- **Claim only what you read.** Say the range and the count you read. If you did not read a note, you did not look at it.
- **Ask when a value is missing.** A date, a stance or a name the person did not give is asked for in the conversation and never chosen. This skill writes no Clarifying question.
- **Stay inside the second brain.** Never read or change a file outside its folder, or a note that the Store's reference file says is not the second brain's.
