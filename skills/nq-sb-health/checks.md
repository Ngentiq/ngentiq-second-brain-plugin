<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# The nine checks

Detail for Step 2 of `SKILL.md`. Each check names the lookup of the Store's reference file it uses. Those lookups cover every note of the second brain, wherever it is kept, and read only the frontmatter for a Property.

When a lookup gives more than you can read in full, do not judge from the part you saw. Run it again for one type at a time. If that is still too much, record the check as not run for that type, and say so.

Run each lookup as the reference file writes it. Where it is a shell command, run it as one command, and do not join two commands or compose one of your own.

"Before a health check" in the Store's reference file may name checks that cannot run in that Store. Record each of those as not run, with the reason it gives.

## What each type needs

Take this from "The product's Properties" in the Store's reference file: the table of what each type needs and may have, and the table of the settings file's Properties. Every note also needs `type`, `id` and `created`.

`owner` on an Item or a Decision is optional, because it may wait on a Clarifying question. `seal` on an Entry is optional for check 2, and check 6 reports an Entry without one. A Store that keeps no seal has no `seal` Property at all.

Forms to check:

| Property | Right form |
|---|---|
| `type` | One of the values in the layout table of the Store's reference file |
| `id` | Eight digits, a hyphen, six digits, a hyphen, two digits |
| `created` | Date, time and offset, such as `2026-12-02T03:18:34-05:00` |
| `due`, `closed`, `decided`, `answered`, `date` | A date with no time, year first, with two digits for the month and for the day |
| `start`, `end` | Two digits, a colon and two digits, on a 24-hour clock, in double quotes |
| `state` | A state that "States" in the Store's reference file gives for the type |
| `owner`, `author`, `person` | One quoted link |
| `areas`, `source`, `with` | A list of quoted links |

## The checks

### 1. The settings file

Read the settings file. Report each of its Properties that is missing or empty, and the `layout` value. A `layout` other than `1` is a finding. Say which it is: lower, higher, or not a whole number.

A file named for the settings that lacks `product: nq-second-brain` is not seen as a second brain at all, so this skill never reaches it. Nothing to report here.

### 2. Missing Properties and values in the wrong form

**Missing.** Use "Find notes that lack a Property", once for each Property a type needs: `id` and `created` for every type, and the rest from the table of what each type needs. Each note it prints is a finding.

**Wrong form.** Use "Find things of a type" for each type. Each line gives the note's `type`, `state`, `due`, day count, `owner`, `created` and `id`. From those lines alone, report:

- A `state` the type does not have.
- An `id` or a `created` in a wrong form.
- A `due` with a value and an empty day count. That `due` is not readable as a date.
- An `owner` that is not one quoted link.

A `type` value that is not in the layout table shows up when you run the lookup with no type set: report each note whose `type` is none of the layout's values.

For the other Properties, use "Print one Property for every note of a type", once for each pair below. Skip a line whose value is empty, since a missing Property is covered above.

| Type | Property | Right form |
|---|---|---|
| Item | `closed` | A date with no time |
| Decision | `decided` | A date with no time |
| Clarifying question | `answered` | A date with no time |
| Appointment | `date` | A date with no time |
| Appointment | `start` | A quoted time on a 24-hour clock |
| Appointment | `end` | A quoted time on a 24-hour clock |
| Appointment | `with` | Quoted links, with a comma between them in the output |
| Entry | `author` | One quoted link |
| Every type that may have it | `areas` | Quoted links, with a comma between them in the output |
| Every type that needs or may have it | `source` | Quoted links, with a comma between them in the output. On an Entry, one quoted link |

### 3. A note in the wrong folder for its type

Use "Find notes outside their type's folder" for each type. A note whose folder differs from the layout table's folder for its type is a finding. The Property is what the Store trusts, so the folder is the fault.

### 4. Two notes under one name, and two notes with one id

Use "Find names used twice" and "Find ids used twice". Each group they print is a finding. A group of names may include a note of the person's own. Say which notes in the group have a `type` and which do not.

### 5. A broken link

Use "Find broken links". It reads only notes that have a `type`, so the person's own notes are not checked, and it treats a link with a label or a heading as a link to the note.

When the second brain's folder sits inside a larger folder of the person's notes, run it from the larger folder, as the reference says, before you call a link broken. A link to one of the person's own notes is not broken.

A link holds a name and no id, so a broken link cannot be traced to its target with certainty. For each one, look for a likely match:

1. If the name has the form of an Entry's name, a date and a time, use "Find a note by id" with that date and time written without punctuation. The Entry may have been renamed by hand.
2. Otherwise list the notes of the type the link implies with "Find things of a type", and pick out names that are close to the broken name. The type is Entry for a link in `source` of an Item, a Decision, an Appointment, a Clarifying question, a Person or an Area, Person for `owner`, `author` and `with`, Area for `areas`, and Theme for a link in `source` of a Position.
3. Report each broken link with its likely match, or as none found. Say plainly that a match is likely and not certain, and that the person confirms it.

A broken link in the body of an Entry is reported and never repaired. Its text is never changed, and a link in its result is put right the next time the result is written.

### 6. An Entry whose text no longer matches its seal, and an Entry with no seal

If the Store keeps no seal, leave this check out. Give it no row in the report, and do not name it among the checks that did not run. If no shell sees the folder, this check cannot run.

Use the command that checks every Entry at once, under "Seal an Entry" in the Store's reference file. Report three kinds separately:

| It prints | And | Report as |
|---|---|---|
| `CHANGED` | | A failed Entry. Its text was changed after it was sealed, and the Store cannot restore it. A clarification or a result added beneath the text does not cause this |
| `NO SEAL` | "Find what links to a thing" finds nothing that links to the Entry | A faulty Entry left by a capture, as `rules/guard-entry.md` describes. It is the person's to remove |
| `NO SEAL` | Something links to the Entry | An Entry with no seal. It was captured where no shell saw the folder, or its seal was removed |

Follow `rules/guard-entry.md`: never open a failed or a faulty Entry for a write.

### 7. No link back to an Entry

Use "Find notes that lack a Property" with `source`, for Items, for Decisions, for Appointments and for Clarifying questions. Each note it prints is a finding. A `source` whose link is broken is found by check 5 and not here.

### 8. Entries not organized, and Clarifying questions open

Count only. Use "Find things by a Property's value" for the Entries whose state is captured and for the Clarifying questions whose state is open. Show the two counts in the table as the notes, and leave the worst three empty. Tell the person that `nq-sb-clarify` takes up both.

### 9. A note with no `type` Property

Use "Find notes that lack a Property" with `type`, across every type. Each note it prints may be the person's own. Report how many there are and their names. Never read one further, never check its links and never change it.
