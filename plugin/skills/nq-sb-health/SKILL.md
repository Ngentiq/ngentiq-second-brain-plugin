---
name: nq-sb-health
description: Checks that the notes of a second brain are sound, reports every fault with the notes it concerns, and repairs only what the person approves. It looks for a bad settings file, missing or malformed Properties, notes in the wrong folder, duplicate names or ids, broken links, Entries whose text changed, and Items, Decisions or Clarifying questions with no Entry behind them. Use it when the person asks for a health check, an upkeep pass, or a check of their notes, links or Entries.
---

<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# nq-sb-health

This skill runs nine checks over the second brain's notes and reports them in one table. It repairs a kind of fault only after the person approves that kind, and it asks when a repair would need a guess. It never rewrites the body of an Entry, never undoes a hand edit silently, never deletes, moves or renames a note, and never touches a file outside the second brain's folder.

## Prerequisites

1. Read `rules/find-notes.md` beside this file and follow it. As that file says, this skill does not stop on a fault in the settings file: a `layout` other than `1`, or a missing `time-zone` or `person`. Report the fault under check 1 in Step 2 and run the other checks. Where the rule finds no settings file, or a Store this skill has no reference for, stop as it says.
2. Read the reference file of the Store that `store` names, beside this file: `stores/obsidian.md` or `stores/hive.md`. Read only that one. It is "the Store's reference file" in every step.
3. Read `rules/guard-entry.md` beside this file. It governs every Entry this skill reads.

## Steps

### Step 1: Say what will happen

Tell the person that this skill reads the second brain's notes and reports first, and writes nothing until they approve a repair.

Then do what "Before a health check" in the Store's reference file says. It says how the notes are reached, when the checks take longer, which checks cannot run in that Store, and when to report check 1 alone and stop.

Done when the person has been told, and you know how the checks will reach the notes or the skill has stopped.

### Step 2: Run the nine checks

Follow `checks.md` beside this file. It lists each check, the lookup of the Store's reference file it uses and which notes belong to it. Run them in order and read no note that a check does not need.

A check that cannot run is not a pass. Record it as not run, with the reason, such as no shell, a check the Store's reference file says cannot run there, a Property it needs that is missing, or more output than you could read in full.

Done when each check has a result, which is a list of notes, a count, or "not run" with its reason. The one exception is check 6 on a Store that keeps no seal, which is left out as `checks.md` says.

### Step 3: Report in one table

Show one table with a row for each check:

| Column | Content |
|---|---|
| Check | Its number and name |
| Notes | How many notes it concerns, or "not run" |
| Worst three | The three notes with the most findings under that check, by name. Put those that cannot be repaired first |

Checks 8 and 9 follow `checks.md` for what their rows show. On a Store that keeps no seal, check 6 has no row, as `checks.md` says. Below the table, say which checks found nothing and which did not run and why. Offer the full list for any check on request, and give it when asked.

Done when the person has seen the table and the note on checks that were clean or not run.

### Step 4: Offer the repairs, one kind at a time

Follow `repairs.md` beside this file. It lists which faults have a repair, what each repair changes, which need an answer first and which the skill only reports.

Skip this step when nothing has a repair, or when check 1 found a `layout` other than `1`. Notes of another layout are reported and not changed.

1. Take one kind of repair, such as links with a likely match, or due dates with a time.
2. Show every change of that kind: the note, the Property or link, the value now and the value it would have.
3. Ask whether to make them all, some, or none. Wait for the answer.
4. For each approved change, use "Change a thing" in the Store's reference file: read the note now, change only what the change names, and read it again afterwards.
5. When a repair would need a guess, ask the person the question that `repairs.md` gives, and use only their answer.
6. Go to the next kind.

"Fix everything" is not approval of changes the person has not seen. When the person says it, walk through every kind that has a repair, in order, showing the full list of changes for each kind before it is approved. Then name what has no repair and is left for the person, as `repairs.md` lists it.

Done when the person has answered for every kind of repair on offer, and each approved change is written and read back.

### Step 5: Say what was found, repaired and left

Tell the person, in a table or short list:

- What each check found, in the counts of Step 3.
- What was repaired, by kind and number of notes.
- What was left, and why: not approved, needs the person's own hand, cannot be repaired, or a check that did not run.

For open Clarifying questions and Entries not yet organized, say that `nq-sb-clarify` takes them up.

Done when the person has seen all three parts.

## Constraints

- **Report first.** Write nothing before the person approves a repair in Step 4.
- **Never change the text of an Entry.** Follow `rules/guard-entry.md`. An Entry that fails its seal is reported and cannot be restored.
- **Never undo a hand edit silently.** A change made by hand, outside these skills, stays until they approve a repair that changes it, and the repair shows the value now.
- **Never delete, move or rename a note.** A repair adds or changes a Property or a link.
- **Leave the person's own notes alone.** A note with no `type` Property is counted and named, and never checked further or changed. The same holds for a note that the Store's reference file says is not the second brain's.
- **Stay inside the second brain.** Change nothing outside its folder, and no note that is not the second brain's.
- **Ask when a repair needs a guess.** Which Person a broken link meant, which of two notes keeps an id, and which Entry an Item came from are questions to the person. This skill writes no Clarifying question.
- **A check that did not run is not a pass.** Say so in the table and give the reason.
