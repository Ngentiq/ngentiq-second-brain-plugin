<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# The body of a Daily list

A Daily list is not an Entry, so its body may hold links. Use the Store's form of a link, as the Store's reference file describes, to the note of each Appointment, each Item and each Clarifying question.

The body holds these sections, in this order, each under a heading with the name below:

1. Appointments
2. Overdue
3. Due today
4. Needs a date
5. Open Clarifying questions

One more section, "Date not readable", comes after "Needs a date" only when an open Item has a `due` that is not readable as a date. Leave it out when there is none.

The group due later, which `rules/item-groups.md` also works out, has no section. An Item due after today is not on today's list.

## Lines

Each scheduled Appointment of today gets one line, in the order section 3 of `rules/appointments.md` gives: its start and end, or "no time", then a link to its note, then the People in `with` and its `location` when the note holds them. An Appointment of another day is not on today's list. The list holds only the second brain's own Appointments.

Each Item gets one line, with a link to its note, its due date, its owner and, in Overdue, its days overdue. An Item that needs a date has no date to show, so its line says "no date". An Item under "Date not readable" shows the text of its `due` as written. Each Clarifying question gets one line with a link to its note.

Inside each Item section, list the Items in the order `rules/item-groups.md` gives. Put Yours first. Put Waiting on others after them, under a line that says "Waiting on others". Put No owner recorded last, under a line that says "No owner recorded". A part with no Items has no line.

## Empty sections

A section with nothing in it holds one line that says so, such as "Nothing is overdue." Add nothing else and invent no line.

## Properties

The note carries the product's Properties for a Daily list: `type`, `id` and `created`, as the Store's reference gives them. Add no other Property. Keep any Property the person added to an existing list.

Write nothing else into the note: no notice, no signature and no comment.
