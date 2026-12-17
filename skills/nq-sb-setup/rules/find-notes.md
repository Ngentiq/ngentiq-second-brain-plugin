<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Find the notes

Follow this before any other step. It finds the second brain this session works on and reads its settings.

## 1. Look for the settings

A second brain keeps its settings in its Store. In a Store that is a folder, they are a file. In the ngentiq hive, they are a note. "The settings file" in every skill and rule means whichever of the two this section finds. Look in both places.

**In the folders.** The settings file is named `nq-second-brain.md`. It sits at the top of the second brain's folder. Look for it with your file tools in each folder this session has: the folder the session started in, any folder added to it, and any folder the person connected to the conversation. Look at the top of each folder and up to two levels down. A session may have no folder, and then this look finds nothing.

A file counts only when its Properties hold `product: nq-second-brain`. A note that only has the name is the person's own note, so leave it alone. A file whose `store` is `hive` does not count either. An earlier version wrote it, and the settings of that second brain are now a note in the hive. Leave the file as it is, and tell the person once that it is no longer read and that they may delete it.

**In the hive.** When the session has the tools of the ngentiq hive, as "Before anything else" in `stores/hive.md` beside the skill names them, look for the settings note as "The settings" in that file says. A session with no such tools has no hive, and this look finds nothing.

| What you find | What to do |
|---|---|
| One settings file and no settings note | Use the file. Its folder is "the second brain's folder" in every other step |
| One settings note and no settings file | Use the note. This second brain has no folder |
| A settings file and a settings note, or more than one settings file | Name each one, a file by its folder and the note as the hive, and ask the person which to use |
| None, and the session has a folder or the hive's tools | Tell the person no second brain is set up here, and offer to run `nq-sb-setup`. Then stop |
| None, and the session has neither | Tell the person to open or connect the folder that holds their notes, or to connect their hive to this client. Then stop |

The skill `nq-sb-setup` does not stop on "none". Its own steps say what it does then.

## 2. Read the settings

Read these Properties from the settings you found:

| Property | Meaning |
|---|---|
| `layout` | The version of the layout these notes were written for |
| `store` | Which Store holds the notes. Read the file `stores/{store}.md` beside the skill before you touch a note |
| `time-zone` | The person's time zone, as a named zone such as `Europe/Paris` |
| `person` | A link to the person's own Person note. This is the author of what they capture |

This skill is written for layout `1`. Check `layout` first:

| `layout` is | What to do |
|---|---|
| `1` | Go on |
| Higher than `1` | Tell the person the notes were written by a newer version of the second brain and that they need to update the plugin. Then stop |
| Lower than `1`, missing, or not a whole number | Tell the person what the settings file holds, and that this version cannot move notes from another layout. Then stop |

Then check the rest:

- If `time-zone` or `person` is missing or empty, tell the person which one, and that running `nq-sb-setup` again sets it. Then stop. Do not go on with a guess for either.
- If the skill has no file for the Store that `store` names, say so and stop.

The skill `nq-sb-health` does not stop on a fault in the settings file. It reports the fault as its own steps say.

## 3. Keep no path

A client may show the same folder under different paths to its file tools and to its shell. A path may also change between conversations.

- Find the folder again in every conversation.
- Never write a full path into a note, a Property or the settings file. Inside the notes, name a note by its name alone.
- When the shell needs the folder, find it there as the Store's reference file describes. Never hand a path from your file tools to the shell, or the other way round.
