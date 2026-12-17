---
name: nq-sb-daily-list
description: Writes the Daily list for today as a note holding today's scheduled Appointments, what is overdue, what is due today, the open Items that need a date and the open Clarifying questions, each line linked to its note. Use it when the person asks for today's Daily list or to refresh it. A second request on the same day replaces that list. To see what is due in the conversation, or for a range of days, without writing a note, use nq-sb-due.
---

<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# nq-sb-daily-list

Writes one Daily list for today as a note, from today's scheduled Appointments, the open Items and the open Clarifying questions, and shows the person what it holds. It is for today only. It sets no reminder and sends nothing.

## Prerequisites

1. Read `rules/find-notes.md` beside this file and follow it. It finds the second brain and its settings.
2. Read the reference file of the Store that `store` names, beside this file: `stores/obsidian.md` or `stores/hive.md`. Read only that one. It is "the Store's reference file" in every step. If it does not describe finding open Items with their dates and owners and adding a thing, say so and stop.
3. When the person asks for a list for another day, say that a Daily list is for today, offer `nq-sb-due` for a range of days, and stop.

## Steps

### Step 1: Work out the Item groups

Follow `rules/item-groups.md` beside this file. It reads today's date as `rules/read-time.md` says, finds the open Items with the Store's lookup, and puts each one in exactly one group: overdue, due today, due later, needs a date or date not readable. It splits each group into Yours, Waiting on others and No owner recorded.

If that file says to stop, because the Store cannot search the notes and there are too many to read, tell the person what it says and stop. Write no Daily list from a part of the notes.

Done when every open Item is in exactly one of the five groups.

### Step 2: Find today's Appointments and the open Clarifying questions

Find the scheduled Appointments of today as section 2 of `rules/appointments.md` beside this file says, with today's date as the first and the last date. No result means there are none.

Use "Find things by a Property's value" in the Store's reference file to find the Clarifying questions whose state is open. It finds them wherever they are kept. Name each by its note's name. Answered ones are not included. No result means there are none.

Done when you hold today's scheduled Appointments and the open Clarifying questions, either of which may be none.

### Step 3: Write the Daily list

Name the note as the Store's reference file says for a Daily list, with today's date. Check whether a Daily list with that name exists, with "Find a note by name".

| What exists | What to do |
|---|---|
| No Daily list for today | Use "Add a thing". Take `created` and `id` from the clock reading of Step 1, as `rules/read-time.md` says |
| One for today | Use "Change a thing". Replace the body. Keep its `id`, `created` and `type`, and every Property the person added |

Lay the body out as `daily-list-body.md` beside this file says. Leave every Daily list for another day as it is.

Done when the note was read back, holds the sections of `daily-list-body.md`, and exactly one Daily list exists for today's date.

### Step 4: Show what it holds

Show the person the sections of the Daily list as written: the count in each section and its lines, with each empty section named in one line. Say that the list is a snapshot of now, and that asking again today replaces it.

Done when the person has seen every section of the note.

## Constraints

- **Today only.** Write no Daily list for any other day. Do not change one for another day.
- **One list per day.** A repeat request replaces the body and keeps the note, its `id` and its `created`.
- **Run only when asked.** Set no reminder, schedule nothing and send nothing.
- **Write only the note.** Change no Item, no Appointment and no Clarifying question. Closing an Item, setting a date or cancelling an Appointment belongs to `nq-sb-due`.
- **The second brain's own notes only.** The list holds no note that the second brain did not write. `nq-sb-due` reports those in the conversation.
- **Same sets as `nq-sb-due`.** The groups come from `rules/item-groups.md` and nowhere else. Items due after today are in no section.
