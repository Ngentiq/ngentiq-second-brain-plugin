<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Appointments

An Appointment is something that takes place on a date, usually at a time, and that the person attends: a meeting, a call, a visit, an event. This file says what an Appointment holds, and how the Appointments of a day or a range are found, shown and changed. It holds for every Store. The Store's reference file says how each operation is done.

## 1. What an Appointment holds

| Property | Value |
|---|---|
| `state` | `scheduled`, then `cancelled` |
| `date` | The day it takes place, with no time: `2026-12-08` |
| `start` | The time it starts, on a 24-hour clock, in double quotes: `"15:00"`. Left out when no time is known |
| `end` | The time it ends, in the same form. Left out when it is not known |
| `with` | A list of links to the People it is with. Left out when there are none |
| `location` | Where it is, as plain text. Left out when it is not known |
| `source` | A list of links to the Entries it came from |
| `areas` | A list of links to Areas, when any fit |

A time is the time on the person's own clock, in the time zone of the settings. When the text names another time zone, keep the time as the text gives it and say so in the body.

The name is what the Appointment is, then its date: `Dentist 2026-12-08`. When that name is taken, add the start time without its colon: `Dentist 2026-12-08 1500`.

The body says in a sentence or two what the Appointment is, from the text. It may be empty.

**One note for one date.** The second brain keeps no repeating Appointment. A standup on five days is five Appointments.

## 2. Find the Appointments of a day or a range

Use "Find scheduled Appointments by date" in the Store's reference file, with the first and the last date. For one day, both are that date. It gives every scheduled Appointment of the second brain in those dates, with its `date`, `start`, `end`, `with` and `location`. A cancelled Appointment is not in the result.

- No result means the second brain holds no scheduled Appointment in those dates. Say it that way. It says nothing about notes that the second brain did not write.
- A `date` that is not in the form `2026-12-08` is not readable, and the lookup may not find such a note by date. `nq-sb-health` reports it.

## 3. Show them

Order by `date`, then by `start`. On one date, put the Appointments with no `start` first, and say "no time" for each.

Show each with its start and end, its name without the date, the People in `with`, and its `location` when it has one. Show the date when the answer covers more than one day. Give no end time, length, place or person that the note does not hold.

Read the clock as `rules/read-time.md` says before you say that an Appointment is past, is now or comes next. Compare the times as text on the 24-hour clock, and never from memory.

## 4. Change one when the person asks

Use "Change a thing" in the Store's reference file, which reads the note again first.

| The person asks to | Change |
|---|---|
| Cancel it | `state` to `cancelled` |
| Move it to another day | `date` to the new date. The name keeps its old date, so tell the person that the name no longer matches, and that they may ask for a rename where the Store allows one |
| Change its time | `start`, and `end` when the person gives one. Remove an `end` that is now before the `start`, and say so |
| Add or change the place | `location` |
| Add someone | A link to that Person in `with`. Look for the Person with "Find a note by name". Use a Person only when the name the person gave is that Person's full name. Add no Person here |

A new date is a real date, and a new time is a real time.

- A full date is used as it is, written year first. A plain day name is worked out from today's date with the commands in section 4 of `rules/read-time.md`. Say the date you took before you write it.
- A time with "am" or "pm", or on a 24-hour clock, is written on a 24-hour clock: "3 pm" is `"15:00"`. A bare hour such as "at 3" is not a time, so ask.
- Words such as "soon", "later" and "next week" are not dates. Ask the person in the conversation. If they give none, change nothing.

The second brain never deletes an Appointment. A cancelled one stays as a record.

## 5. What the second brain does not do

- It sends no reminder and no notice. An Appointment is shown when the person asks what is on, and on the Daily list.
- It reads no calendar of another program, and writes to none.
- It does not take over an appointment note that someone else wrote in the same Store. Such a note has no `id`, and it is reported as a note the second brain did not write. To keep one in the second brain, the person captures it.
