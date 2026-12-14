<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Organize an Entry

This files one Entry. It adds the Items, Decisions and Appointments the text supports, uses the People and Areas the second brain holds, records a Clarifying question for each thing it could not work out, and marks the Entry organized. It never changes the text of the Entry, and it adds no Person. A Person is added only on the person's answer, as `rules/apply-answers.md` says.

Follow `rules/ask-never-guess.md` throughout. Use the Store's reference file for how each operation is done.

"The person" below is the one whose second brain this is. Their own Person note is the `person` in the settings.

## 1. Read the Entry and what already hangs on it

1. Read the Entry once, now. Keep its text for the rest of this conversation, and do not read it again unless a step changes it. The text is the part `rules/guard-entry.md` names, above the marker line. Organize from the text only. The added part beneath it is the second brain's own record and holds nothing to file.
2. Find what links to the Entry. An earlier session may have stopped part way. An Item, a Decision, an Appointment or a Clarifying question that already names this Entry as its source is a part that is done. Read each one and do not add it again.
3. List the Areas, the People and the open Clarifying questions, with the Store's lookups. Their names are enough. Read one only when a step needs what it holds.

## 2. Read the time

Read the time as `rules/read-time.md` says. Each note this file adds takes its `id` and `created` from that read.

Dates in the Entry's text are worked out from the date the Entry was created, not from today, because the Entry may be older than this session.

## 3. List the parts

Read the Entry's text and list each part that needs a note:

| Part | What counts |
|---|---|
| Follow-up | Something someone has to do, check or send |
| Appointment | Something that takes place on a date, usually at a time, and that the person attends: a meeting, a call, a visit, an event |
| Decision | Something the text says was decided. Something only discussed, or proposed, is not a decision |
| Name | Any person the text names |
| Writer | Who wrote the text, when someone other than the person did |
| Area | Where the text belongs, when it can be told |

The same thing may be several parts. A follow-up with a named owner is one follow-up and one name.

**A follow-up or an Appointment.**

| The text | The part |
|---|---|
| Names something that takes place at a time, or calls it a meeting, a call, an appointment, a visit or an event: "dentist Tuesday at 3 pm", "call with Dana on Friday at 2 pm" | An Appointment |
| Names something to do, check or send, with or without a date to do it by: "call Dana about the contract by Friday" | A follow-up |
| Could be either: "Dana, Friday" | Record a Clarifying question that asks which |

One sentence may hold both. "Meet Dana on Friday at 2 pm and send her the contract first" is one Appointment and one follow-up.

The text is the person's whole message, so it may hold the words that asked for the capture, such as "capture this". Those words are not a part.

**Whose words they are.** The text is the person's own words unless they said it came from someone else, or it plainly reads as a message or a document from someone else, such as an email with a greeting and a signature. In the person's own words, "I" is the person. In text someone else wrote, "I" is the writer.

## 4. Settle the people

For each name in the text, compare it with the names of the People the second brain holds, ignoring case.

| What you find | What to do |
|---|---|
| One Person whose full name is the name in the text | Use that Person |
| The text gives part of a name, such as a first name, and one or more People fit it | Use no Person yet. Record a Clarifying question that names each candidate and asks whether it is one of them or someone new |
| No Person fits | The name is new. Record a Clarifying question that asks who this is and what to call them |

Ask each name once. Where one name appears in several parts, one Clarifying question covers them all, and it lists every note that waits on the name.

**The writer.** When the text is someone else's:

- If the person named the writer, or the text makes it plain, such as a signature, settle that name by the table above. A settled writer becomes the Entry's source in section 10.
- If the person did not say and the text does not make it plain, record a Clarifying question that asks who wrote it.

## 5. Settle the Areas

Link only to Areas that exist.

| What you find | What to do |
|---|---|
| One Area clearly fits | Use it |
| The person named an Area that exists | Take it as a hint, and check it against the text. Use it unless the text points elsewhere |
| More than one Area fits, or the hint and the text disagree | Record a Clarifying question that names the candidates |
| The person named an Area the second brain does not hold | Record a Clarifying question that says so, names the Areas that exist, and says that `nq-sb-setup` adds an Area |
| No Area fits, and the person named none | Link none, and ask nothing. The person is never required to name an Area |

## 6. Add the Items

Add an Item for each follow-up. Give it a short title that says what has to be done, its state `open`, and the Entry as its source.

**Owner.**

| The text | The owner |
|---|---|
| The person's own words say they will do it: "I will send the contract" | The person |
| The person's own words give a bare instruction with nobody named as the one to do it: "call Dana about the contract Friday" | The person. A note to oneself means oneself. Dana is someone the Item is about, not its owner |
| The text names who will do it, and section 4 settled that Person | That Person |
| The text names who will do it, and that name waits on a Clarifying question | Leave the owner out. The question for the name lists this Item |
| Text someone else wrote says "I will" | The writer, once settled. Until then leave the owner out, and the question about the writer lists this Item |
| Nothing says who will do it, in text someone else wrote | Leave the owner out and record a Clarifying question |

Keep the owner you set for the account, so the person can correct it.

**Due date.** Set it only when the text gives a date.

- A full date in the text is used as it is, written year first.
- A plain day name, such as "Friday", is worked out from the date the Entry was created, as section 4 of `rules/read-time.md` says. That rule gives the first such day after the Entry's date, and it says to ask when the Entry's date is that same weekday.
- "Today", "yesterday" and "tomorrow" are worked out from the date the Entry was created: that date, the day before it and the day after it. Use the command in section 4 of `rules/read-time.md` for the day before or after. This holds for a date something was decided as well as for a due date. Record no Clarifying question for these words.
- Anything else is not a date you may work out: "next Friday", "this Friday", "end of the week", "end of the month", "in two weeks", "soon". Leave the date out and record a Clarifying question that quotes the words.
- An Item with no date stays open with none.

Keep each date you worked out, with the words it came from, for the account. The account says which date you took each of those words to mean.

**Areas.** Link the Areas settled in section 5.

## 7. Add the Decisions

Add a Decision for each part the text says was decided. Give it a short title that says what was decided, and the Entry as its source.

- Set the owner to the Person who decided it, only when the text says who did and that Person is settled. "We decided" in the person's own words does not name one owner, so leave it out.
- Set the date decided only when the text gives it, by the same rules as a due date.
- When the text could mean either decided or discussed, add no Decision. Record a Clarifying question.
- Link the Areas settled in section 5.

## 8. Add the Appointments

Add an Appointment for each part that section 3 lists as one. Section 1 of `rules/appointments.md` beside this file gives its Properties, its name and its body. Give it the state `scheduled` and the Entry as its source.

**The date.** Work it out by the rules for a due date in section 6. An Appointment needs a date. When the text gives none that those rules allow, add no Appointment. Record a Clarifying question that quotes the words and says that the Appointment is added once the date is known.

**The times.**

- A time with "am" or "pm", or on a 24-hour clock, is written on a 24-hour clock: "3 pm" is `"15:00"`, and "9:30 am" is `"09:30"`. "Noon" is `"12:00"`.
- A bare hour from 1 to 12 with no "am" or "pm", such as "at 3", is not a time you may work out. So is "midnight", which does not say which day. Add the Appointment with no `start`, and record a Clarifying question that names it.
- Words such as "morning", "after lunch" and "end of day" are not times. Leave `start` out and keep the words in the body. Ask nothing.
- Set `end` only when the text gives an end time, or a length in whole or half hours that ends on the same day. Keep any other length in the body.

**The people.** A name the text gives as someone the Appointment is with goes into `with`, once section 4 settled that Person. A name that waits on a Clarifying question is left out, and that question lists this Appointment. Never put the person themselves into `with`.

**A repeating Appointment.** When the text says it repeats, such as "every Monday at 9 am", add no Appointment. Record a Clarifying question that says the second brain keeps one Appointment for one date, and asks which dates to add.

**One that exists.** Before you add one, find the scheduled Appointments on the same date, as section 2 of `rules/appointments.md` says. When one has the same name, or the same start and the same people, the text may be about that one. Add no second. Record a Clarifying question that names it and asks whether it is the same.

**Areas.** Link the Areas settled in section 5.

Keep each date and time you worked out, with the words it came from, for the account.

## 9. Record the Clarifying questions

For each thing you could not work out, record a Clarifying question as `rules/ask-never-guess.md` says.

- Before you add one, look at the open Clarifying questions listed in section 1. If one already asks the same thing, such as who a name is, add this Entry to its `source` and add what this Entry needs to its body. Do not add a second.
- A new one has the state `open` and the Entry as its source.
- Its body asks one thing. Then it says what the answer will change, and names each note that waits on it, such as the Item whose owner is missing.
- Write no credential into it, as the Store's reference says.

## 10. Change the Entry, once

Make every change to the Entry in one go, so the note is written once:

- Add the Areas settled in section 5 to its `areas`.
- Add its `source`, when the writer is a settled Person.
- Change its `state` from `captured` to `organized`.
- When no Clarifying question that names this Entry is open, the capture is done. Write the result in the same go, as `rules/guard-entry.md` says under "Write the result". When a question is open, the result waits for its answer.

Change the Entry as the Store's reference says for an Entry, and leave its text alone. Then check that the text is as it was, the way that file gives. If it changed, stop and tell the person.

The Entry is organized once every part in section 3 has a note or a Clarifying question. An open Clarifying question that blocks a part does not keep the Entry from being organized.

## 11. Keep the account

Keep, for the account at the end: the Entry, each note added with its type, title and owner, each Appointment with its date and its start, each Clarifying question added, and each date and time you worked out with the words it came from.
