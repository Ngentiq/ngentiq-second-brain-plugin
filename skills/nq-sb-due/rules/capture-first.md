<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Capture first

The person's words are kept before the second brain acts on them. A note that was made or changed because of something the person said links back to an Entry that holds what they said.

## When this applies

A skill is about to add or change a note because of a message from the person, and the message holds something to keep: a fact, a reason, a name or a date that the change itself will not record.

| The message | Captured first |
|---|---|
| "Close the Dana item, she called and agreed the terms" | Yes. The reason is something to keep |
| "Add the Area Northfield, it winds down in March" | Yes. The Area note will not hold the second part |
| The stance for a Position, in the person's own words | Yes |
| "Yes", "no", "the second one", "leave it", "stop" | No. It is a choice among things the skill offered |
| A bare answer to the skill's own question, such as a name, a date or a time zone | No |

When you cannot tell, capture it. An Entry too many costs little, and words that were not kept cannot be brought back.

`nq-sb-capture` writes its Entry in its own steps, and an answer to a Clarifying question is recorded as `rules/guard-entry.md` says. This rule is for every other write.

## What to do

1. Look at the message as `rules/guard-entry.md` says under "Before you write".
2. Read the time as `rules/read-time.md` says.
3. Add an Entry, as "Add a thing" in the Store's reference file says. Its text is the person's whole message, from its first character to its last, character for character. Never take a part of the message. Its author is the Person in the settings' `person`, and its state is `captured`.
4. Read the Entry back, compare its text with the message, and seal it, as `rules/guard-entry.md` says under "Checking one".
5. Do what the skill was doing. Add the Entry to the `source` of each note the skill adds or changes because of the message.
6. Leave the Entry's state as `captured`. Tell the person that their message is saved as an Entry, by its name, and that `nq-sb-clarify` organizes whatever else it holds.

When the second brain has no settings file yet, as in a first setup, keep the message and do this once the settings file is written.
