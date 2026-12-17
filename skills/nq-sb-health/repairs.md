<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# The repairs

Detail for Step 4 of `SKILL.md`. Each row is one kind. Offer the kinds in this order, one at a time, and make a change only after the person approves it.

Make each change as "Change a thing" in the Store's reference file says: read the note now, change only the line the repair names, keep every other line, and read the note again. For an Entry, follow what that section says for an Entry and `rules/guard-entry.md`: change a line of the frontmatter only, then check the seal.

A repair touches only a note that has a `type`. A note of the person's own is never changed, and neither is a note that the Store's reference file says is not the second brain's.

## Kinds the skill repairs

| Kind | What would change | Needs from the person |
|---|---|---|
| A broken link with a likely match | The link in a named Property, or in the body of a note other than an Entry, from the broken name to the match's name | Approval of each pair. Say plainly that the match is likely and not certain, because a link holds a name and no id |
| A `due`, `closed` or `decided` with a time | The value, cut to the date as written | Approval. State the date that results |
| A missing `id` on a note whose `created` is in the right form | The `id` is added, made from `created` in the form `rules/read-time.md` gives, with the first count that no other note uses | Approval. Check first that the id is free, with "Find a note by id" |
| A missing `seal` on an Entry that something links to, in a Store that keeps a seal | The `seal` is added, from the text as it is now | Approval, after being told that this accepts the text as it is now and cannot show whether it was changed before |

## Kinds that need an answer first

| Kind | The question | Then |
|---|---|---|
| A broken link with no match | Which note did it mean, or should the link be removed from the Property | Change the link to the named note, or remove the link when the person says so. Never remove it unasked |
| A broken owner or author link | Which Person it meant, with the names of the People that exist | Use the name they give. Do not pick one |
| Two notes with one id | Which note keeps the id | Give the other note a new id made from its `created`, with a free count. Change nothing else |
| An Item, a Decision or a Clarifying question with no `source` | Which Entry it came from | Add a link to the Entry they name to `source`, after checking it exists |
| A missing Property that the notes do not show, such as `state` or `author` | What its value is | Add what they say. When they do not know, leave the note as it is and report it |
| A `created` without a time, or an `id` or `state` in a wrong form | What the right value is | Use their answer. Never work one out |
| A `due` that is not readable as a date | What date it means | Set `due` to the date they give, with no time. Never work one out from words such as "next week" |
| A missing `person` in the settings file | Which Person is the person's own, with the names of the People that exist | Add the link to the Person they name |

"I don't know" is an answer. Leave the fault and report it.

## Faults the skill only reports

| Fault | Why, and what to tell the person |
|---|---|
| An Entry that fails its seal | The text cannot be restored. Tell the person which Entries failed, so they can compare them with what they remember or with a backup |
| A faulty Entry left by a capture | It has no seal and nothing links to it. It is the person's to remove. The second brain deletes no note |
| A broken link in the body of an Entry | An Entry's body is never changed |
| A note in the wrong folder | A note is never moved here. Tell the person to drag the note into the folder for its type in Obsidian, which keeps the links to it |
| Two notes under one name | A note is never renamed here. Tell the person to rename one in Obsidian, which updates its links |
| A `layout` other than `1`, or a missing `layout`, `store` or `product` | This version cannot move notes from another layout, and it does not guess what a settings file should say |
| A missing `time-zone` in the settings file | `nq-sb-setup` sets it, and confirms it by reading the clock |
| A note with no `type` Property | It may be the person's own. Leave it |
| Entries not organized, and open Clarifying questions | Counts only. `nq-sb-clarify` takes them up |
