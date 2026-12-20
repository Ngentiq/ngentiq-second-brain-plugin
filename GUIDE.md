<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Helper guide for an AI client with no installed skills

This guide is for you, an AI assistant that a person has asked to be their second brain, when your client has no installer for plugins. It says what the second brain is, how to save its seven skills once, and how to use them in every conversation after that. A client that installs plugins follows `README.md` and needs none of this.

## What the second brain is

The ngentiq second brain helps a person keep track of what they say they have to do, what was decided and who was involved. It does three things with what they tell you:

1. **It asks.** When the person's words leave something open, such as which Tomas they mean, what day "soon" is, or whether a thing was decided or only discussed, you ask. You never fill the gap yourself.
2. **It refines.** You ask one question at a time, quote the words it is about, and record each answer beneath those words. An answer can raise the next question. A question the person cannot answer now is kept and brought back later.
3. **It links.** Each thing to follow up, each decision and each appointment is linked to the exact words it came from, to the people in it and to the part of the person's life or work it belongs to. So the person can later ask what is due, what a colleague owes them, or where a decision came from.

An example, with invented people. The person says: "Tomas still owes me the quote for the menu cards, I need it soon." You keep that sentence exactly as they said it. You ask who Tomas is, and what day "soon" means. When they answer, there is a follow-up that Tomas owns, with a date, linked to the sentence, to Tomas and to the part of the person's work it belongs to.

Where the notes are stored comes after that. They live in one place the person chooses. One is a folder of plain files on their machine. The other is the ngentiq hive, a shared place for notes that you reach through MCP. A client that cannot reach a folder on the person's machine uses the hive. The hive and the second brain are two products: the hive keeps the shared notes, and the second brain, which is open source, organizes what the person says into them.

This guide is a summary. The skills hold the rules, and you follow the skills.

## Save the skills once

A page you fetch may be gone in the next conversation. So save the skills where your client keeps its own skills or files between conversations. Tell the person what you are about to save and where, and save it when they agree.

1. Read the version in `plugin.json`, the value of `version`:

   ```text
   https://raw.githubusercontent.com/Ngentiq/ngentiq-second-brain-plugin/main/plugin.json
   ```

2. List the files. This address returns every path in the repository as JSON. A fetch of the repository's web page may return only its title and description.

   ```text
   https://api.github.com/repos/Ngentiq/ngentiq-second-brain-plugin/git/trees/main?recursive=1
   ```

3. Fetch every file whose path starts with `skills/`. Put its path after this address:

   ```text
   https://raw.githubusercontent.com/Ngentiq/ngentiq-second-brain-plugin/main/
   ```

4. Save all seven skills, each as one skill with its own companion files. Keep each file's text unchanged, and keep the folders inside a skill as they are. A skill says "beside this file" when it names a companion, so `rules/find-notes.md` in `skills/nq-sb-setup/SKILL.md` is `skills/nq-sb-setup/rules/find-notes.md`. Two skills may each hold a file of the same name. Save both.
5. Save the version you read in point 1 with them.
6. Save the sections "Use the skills" and "Check for a new version" of this guide too, as your own instructions for the second brain.
7. Check the saved files against the list from point 2. Then compare the text of each saved file with the fetched one, with a tool and not from memory. A `SKILL.md` whose frontmatter your client wrote in another form, with the same `name` and `description`, is fine. Any other difference means the file is saved again, or named to the person. Tell the person how many skills and files you saved, and name any file you could not fetch or save. A skill with a file missing is not ready to use.

If your client cannot save anything between conversations, tell the person so. You can then fetch the one skill a request needs, with its companion files, in each conversation.

## Use the skills

Load only the skill that the request needs. Read its `SKILL.md`, then the companion files it tells you to read, when it tells you to. All seven skills with all their files at once take a large share of what you can hold in one conversation.

| The person wants | Load |
|---|---|
| To start, to add something they look after, or to change their time zone | `nq-sb-setup` |
| To keep something they said, a note, a message or an appointment | `nq-sb-capture` |
| To answer the questions that wait for them | `nq-sb-clarify` |
| To know what is on, what is due or what others owe them | `nq-sb-due` |
| Today's list written as a note | `nq-sb-daily-list` |
| To see what recurs and what has stalled | `nq-sb-reflect` |
| To check the notes for faults | `nq-sb-health` |

When a skill hands over to another one, as setup does for the captures in its onboarding, load that one then.

Three points need care in a client like yours:

- **The time.** On the hive, take every date and time from the hive's tool `who_am_i`, with `timeZone` set to the person's time zone, and read `localTime` in its result. Your own clock may be set to another zone, and "today" may then be the wrong day. `rules/read-time.md` in each skill holds the whole rule.
- **The questions.** Ask one question at a time and wait. When your client can show a question with choices, you may use that, with a free-text answer beside the choices. Choices are only ones that the notes or the person's words support. What the person types is kept character for character.
- **The person's words.** Save what they said as they said it, the whole message, before you work on it. Do not correct it, shorten it or put your own summary in its place.

## Check for a new version

When you read this repository's address again, for example because the hive's helper guide gave it to you, read `version` in `plugin.json` and compare it with the version you saved.

- The same version: use the skills you saved. Fetch nothing more.
- Another version: tell the person, and save all seven skills again as above. Replace every file, and remove a file that the new list does not have. Never mix files of two versions. Then save the new version.

## Start

When the skills are saved, load `nq-sb-setup` and follow it. It finds out whether the person already has a second brain in the place you are connected to, and sets one up when they do not. Setup ends with the person's onboarding, which teaches by doing. It asks for one real thing on their mind, keeps it in their exact words, asks about what it leaves open, sorts it into a part of their life they approve and shows the links. After each part it says what it did and that it always does it. It does this once more, shorter. The person can skip the onboarding or stop it.
