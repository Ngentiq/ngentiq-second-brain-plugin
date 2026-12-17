<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# How the Item groups are worked out

`nq-sb-due` and `nq-sb-daily-list` both follow this file, so that they give the same sets for the same notes.

Nothing here is stored. Work the groups out again each time you are asked.

## 1. Take today's date

Read the clock as `rules/read-time.md` says and keep the date part. Never take "today" from memory.

## 2. Find the open Items

Use "Find open Items with their dates and owners" in the Store's reference file, with today's date. It gives every open Item with its `due`, its day count and its `owner`, wherever the Item is kept. Closed Items are not in the result, so they appear in no group.

- No result means there are no open Items. Every group is then empty.
- Find the Items only the way the Store's reference file gives. Where that file sends the lookup "The slower way", follow it, and stop when it says to stop.
- Name each Item by its note's name, without a folder. That name is its title.

## 3. Put each Item in one group

The lookup gives each Item's `due` and its day count, which is the number of days from today to the `due`. Do not work the count out yourself.

| Group | An open Item belongs to it when |
|---|---|
| Overdue | Its day count is below zero |
| Due today | Its day count is zero |
| Due later | Its day count is above zero |
| Needs a date | It has no `due` |
| Date not readable | It has a `due`, and the lookup gave no day count for it |

Every open Item is in exactly one group.

Only a date in the form `2026-12-05` is readable: four digits, two, then two. A `due` in any other form, such as words a person typed by hand, a date with a time, or `2026-12-5`, is not readable. Show its text as written and never guess what it meant.

"Due later" is not part of what is due now. `nq-sb-due` shows the part of it that falls inside a range the person asks for, and the Daily list never shows it.

## 4. Sort each group by owner

Read the person's own Person from the `person` Property of the settings. Split the Items of each group three ways:

| Part | An Item belongs to it when |
|---|---|
| Yours | Its `owner` is a link to the person's own Person |
| Waiting on others | Its `owner` is a link to another Person |
| No owner recorded | It has no `owner` |

Never give an Item an owner it does not have.

## 5. Order and show

Show the groups in this order: Overdue, Due today, Needs a date, Date not readable. A skill that shows a part of Due later puts it after Due today.

Inside a group, put Yours first, then Waiting on others, then No owner recorded.

Inside a part, order by `due`, oldest first, and by title when two dates are equal. Order the Items that need a date, and those whose date is not readable, by title.

An overdue Item shows how many days overdue it is: the day count without its minus sign.
