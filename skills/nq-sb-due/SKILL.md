---
name: nq-sb-due
description: Answers in the conversation what is on and what is due, as the scheduled Appointments of a day or a range, then what is overdue, what is due today and which open Items need a date. It lets the person close an Item, set a due date or change an owner, and cancel or move an Appointment. Use it when the person asks what is due, what is overdue, what is coming up in a range such as this week, or what they are waiting on from others. Use it too when the person asks for their agenda, their schedule, their calendar, their meetings or their appointments, or when their next one is. It also looks at what else the Store holds for such a question. It writes no note; to write the day's Daily list as a note, use nq-sb-daily-list.
---

<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# nq-sb-due

Takes a question about what is on or what is due and answers it in the conversation. It shows the scheduled Appointments of today, groups the open Items as overdue, due today and needing a date, and on request covers a range of days. It then changes an Item or an Appointment when the person asks. It writes no list and no Clarifying question, stores no group, sets no reminder and sends nothing.

Its answer says which notes it covers. When the person asks for their agenda, their schedule or their meetings, it also looks at what else the Store holds, and reports that as notes the second brain did not write.

## Prerequisites

1. Read `rules/find-notes.md` beside this file and follow it. It finds the second brain and its settings.
2. Read the reference file of the Store that `store` names, beside this file: `stores/obsidian.md` or `stores/hive.md`. Read only that one. It is "the Store's reference file" in every step. If it does not describe finding open Items with their dates and owners, and finding scheduled Appointments by date, say so and stop.
3. Read `rules/answer-scope.md` and `rules/appointments.md` beside this file.

## Steps

### Step 1: Work out the groups

Follow `rules/item-groups.md` beside this file. It reads today's date as `rules/read-time.md` says, finds the open Items with the Store's lookup, and puts each one in exactly one group: overdue, due today, due later, needs a date or date not readable. It splits each group into Yours, Waiting on others and No owner recorded.

If that file says to stop, because the Store cannot search the notes and there are too many to read, tell the person what it says and stop.

Done when every open Item is in exactly one of the five groups, and no Item was read that the Store's lookup did not need.

### Step 2: Add the range, when the person named one

Skip this step when the person named no range.

Work the range out from today's date, with the commands in section 4 of `rules/read-time.md`. Never count days in your head.

- "The next 14 days" is today through the date 14 days on.
- "This week" is today through the coming Sunday. Take the weekday of today from the command and add the days that are left.
- "Tomorrow" is the day after today, as both the first and the last day.
- A range that starts after today starts on the date the person named.

Tell the person the first and last dates you took the words to mean. Ask when the words allow more than one reading, such as "next week".

Add one group, "Due in the range": the Items of the group due later whose `due` falls on or before the last day, and on or after the first day when the range starts after today. Split and order it as `rules/item-groups.md` says. The other groups stay as they are. A range that ended before today adds no group, because an open Item with a past date is overdue.

Done when the person has been told the dates of the range, and the new group holds only Items dated inside it.

### Step 3: Find the Appointments

Find the scheduled Appointments as section 2 of `rules/appointments.md` says. With no range, the first and the last date are today. With a range from Step 2, they are its first and last days.

When the person asks for their next Appointment, look from today through the date 14 days on, worked out as Step 2 says. If that holds none, say so with the last date you looked at, and ask whether to look further.

Done when you hold the scheduled Appointments of those dates, which may be none, and you know the first and the last date you looked at.

### Step 4: Show the answer

Show the parts in this order.

**Appointments.** Show them as section 3 of `rules/appointments.md` says, under the dates you looked at. When there are none, say in one line that the second brain holds no scheduled Appointment in those dates. Leave this part out only when the person asked about Items alone, such as what is overdue or what they wait for from others.

**The Item groups.** Show them in the order `rules/item-groups.md` gives: overdue, due today, due in the range when there is one, needs a date, date not readable. Do not show the rest of the group due later. Say in one line how many open Items are due after what is shown. Leave this part out only when the person asked for their meetings or their appointments alone.

Within each group, show Yours first, then Waiting on others as the things the person waits for, then No owner recorded.

Show each Item with its title, its due date, its owner, and for an overdue Item the number of days overdue. An Item that needs a date has no date to show, so say "no date". An Item whose date is not readable shows the text of its `due` as written.

Order by date, oldest first, unless the person asks for another order.

The person may ask to filter or order by a Property they added, such as a priority.

- To filter on a value, use "Find things by a Property's value" in the Store's reference file with that Property and value, and keep only the Items it returns.
- To order by it, use "Print one Property for every note of a type" in the Store's reference file with that Property, and order the Items by the value it gives. Do not read the Items one at a time for this, unless that is how the Store's reference file does the lookup.
- Say so when some Items lack the Property, and place those last.

When a group or a part has nothing in it, say so in one line. Do not add Items, Appointments, dates or text to fill it.

**What the answer covers.** Say it in the one line that section 1 of `rules/answer-scope.md` gives.

**Other notes in the Store.** When the person asked for their agenda, their schedule, their calendar, their meetings or their appointments, follow section 3 of `rules/answer-scope.md`. Show what it finds under a heading of its own, apart from the parts above.

Done when each part is shown or named as empty in one line, every overdue Item shows its days overdue, and the answer holds the line that says what it covers.

### Step 5: Act on an Item or an Appointment when the person asks

Skip this step when the person asks for nothing more.

Find the note among the open Items from Step 1 and the scheduled Appointments from Step 3, by matching the person's words against the titles. Closed Items and cancelled Appointments are never candidates. If no title matches, say so and ask the person for more of the title. When more than one matches, name the candidates with their dates and ask which. Never choose one for the person. A note that the second brain did not write is never a candidate.

When the person's message holds more than the change itself, such as why an Item is closed, follow `rules/capture-first.md` beside this file before you write.

For an Appointment, make the change as section 4 of `rules/appointments.md` says.

For an Item, use "Change a thing" in the Store's reference file, which reads the note again first:

| The person asks to | Change |
|---|---|
| Close it | `state` to closed, and `closed` to today's date, read from the clock as `rules/read-time.md` says |
| Set or change its date | `due` to the new date, with no time |
| Change its owner | `owner` to a link to the Person named |

A new date must be a real date.

- Words such as "soon", "later" and "next week" are not dates. Ask the person for a date in the conversation, as `rules/ask-never-guess.md` says for a skill that writes no Clarifying question. If they give none, leave the note as it is.
- A plain day name such as "Friday", and a count such as "in three days", are worked out from today's date with the commands in section 4 of `rules/read-time.md`. Say the date you took before you write it. Ask when that file says to ask.

For a new owner, look for the Person with "Find a note by name" in the Store's reference file. Use a Person only when the name the person gave is that Person's full name. When none exists, or more than one could match, leave the Item as it is and tell the person. Never add a Person here.

To add an Appointment or an Item, the person captures it. Say that `nq-sb-capture` does that, and add none here.

After the change, say what changed on which note. A closed Item leaves every group, and a cancelled Appointment leaves the answer. Show the answer again when the person asks.

Done when the note was read back after the write and shows the new value, and the person has been told what changed, or nothing was changed because the person gave no date or no Person matched.

## Constraints

- **Answer only when asked.** Run once per request. Set no reminder, schedule nothing and send nothing.
- **Store no group.** The groups are worked out each time. Write no Property, note or list for them.
- **Write no Clarifying question.** A question about a date, a time or an owner is asked in the conversation and nowhere else.
- **Find by the Store's lookup.** Find Items and Appointments the way the Store's reference file gives, and no other way. Where the Store can search by a Property, reading every note to find what is due defeats the skill's purpose.
- **Keep the person's Properties.** A change touches only the Properties it names. Every other line of the note stays as it is.
- **Never guess a date, a time or an owner.** Ask when the person's words do not give one.
- **Say what the answer covers.** The answer names the types it read. Never say the Store holds none of a kind that no lookup looked for, as `rules/answer-scope.md` says.
- **Change only the second brain's notes.** A note that the second brain did not write is read and never changed.
- **Capture first.** Words of the person's that hold more than a choice are saved as an Entry before the change they lead to, as `rules/capture-first.md` says.
