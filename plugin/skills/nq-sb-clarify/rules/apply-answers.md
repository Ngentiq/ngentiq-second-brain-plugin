<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Apply an answer

What to do with the person's answer to one Clarifying question. Use the Store's reference file for how each operation is done, and `rules/ask-never-guess.md` for what an answer means.

## Asking

1. Read the Clarifying question now. The person may have answered or changed it by hand. If its state is no longer `open`, skip it.
2. If its body ends with a line that says it was asked before and not answered, tell the person so, and offer to leave it.
3. Show the person the part of the Entry the question concerns: the sentence or the few lines, quoted exactly. If you have not read that Entry in this conversation, read it once now. Offer the whole text, and show it only when they ask.
4. Ask the one question and wait.

## Before you write

Look at the answer first. If it holds what looks like a password, a key, a token or a card number, write nothing, and do as the Store's reference says: tell the person what kind of thing you saw, and ask for the answer again without it.

## Applying

| The answer | What to do |
|---|---|
| "I don't know", or the person declines | Leave the question open. Add the dated line that `rules/ask-never-guess.md` gives to the end of its body. Do not ask it again in this conversation |
| Says a name is a Person the second brain holds | Use that Person. Add no new one |
| Says a name is someone new, and what to call them | Add the Person, after checking the name is free as "Names" in the Store's reference says, with each Entry the question names as its `source`. If the name is taken, ask the person what to call the new one |
| Picks one of several People | Use that Person |
| Gives an owner | Settle the name as the three rows above say, then set the owner |
| Gives a date | Set `due` on the Item, or the date decided on the Decision. See "A date in an answer" |
| Gives the date of an Appointment that waited on one | Add the Appointment as section 8 of `rules/organize.md` says, with each Entry the question names as its source |
| Gives the time of an Appointment | Set `start` on it, written as section 8 of `rules/organize.md` says. If the answer gives no "am" or "pm", ask again |
| Gives the dates of a repeating Appointment | Add one Appointment for each date the answer gives, and none for a date it does not give |
| Says the text is about an Appointment that exists | Add no second. Add each Entry the question names to that Appointment's `source`, and change only what the answer says is new |
| Says something was decided | Add the Decision, with each Entry the question names as its source, and with an owner and a date only if the answer gives them |
| Says something was only discussed | Add no Decision |
| Names an Area that exists | Link each Entry, Item and Decision the question concerned to that Area |
| Names an Area that does not exist | Do not add it. Tell the person that `nq-sb-setup` adds an Area, and leave the question open |
| Says something that raises a new unknown | Record a new Clarifying question for it |

**Once a Person is settled**, do everything that waited on the name. The question's body names the notes that wait.

- Set the Person as the owner of each Item and Decision that waited on that name as its owner.
- Add the Person to `with` on each Appointment that waited on that name.
- If the Person is the writer of an Entry's text, add them as that Entry's `source`, and set them as the owner of each Item that waited on the writer.
- If the question covers more than one Entry, do this for each.

**A date in an answer** is worked out from today, because the person is answering now.

- A full date is used as it is, written year first.
- A plain day name is worked out from today's date, as section 4 of `rules/read-time.md` says. Tell the person the date you took it to mean.
- For anything else, such as "next week" or "soon", ask again in the conversation for a date or a day name. Leave the question open if they give none.

Before you link a note to a Person or an Area, check that the target exists. When an answer changes an Item or a Decision, read that note now and change only the Properties the answer allows. When an answer changes an Entry, change it as the Store's reference says for an Entry, and check afterwards that its text is as it was.

## Closing the question

An answer is an update to the capture it clarifies, so it is kept in the Entry and not in the question. When the answer settled the question, do these in order:

1. Record the clarification in each Entry the question names in its `source`, as `rules/guard-entry.md` says under "Record a clarification": the question as you asked it, and the person's answer in their words.
2. Change the question's state to `answered`, and add the Property `answered` with today's date, read from the clock. Write nothing into its body.
3. For each of those Entries, when no Clarifying question that names it is still open, the capture is done. Write its result, as `rules/guard-entry.md` says under "Write the result".

When the answer settled only part of the question, record a new Clarifying question for the rest, then close this one as above. The result waits, because a question is open. When the answer was "I don't know", the question stays open and no clarification is recorded.

A Clarifying question answered by an earlier version may hold its answer in its own body. Leave it as it is.
