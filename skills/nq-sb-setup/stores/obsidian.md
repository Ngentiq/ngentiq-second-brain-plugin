<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# The Obsidian Store

How each operation of the second brain is done when the notes are an Obsidian vault on the person's own machine. A skill says what to do in the product's terms, and this file says how.

In this Store a person can open and change any note by hand in Obsidian. Expect that, and never assume a note is as you last wrote it.

## The layout

The second brain's folder is the folder that holds `nq-second-brain.md`. Everything below is inside it. It may sit inside a larger folder of the person's own notes. Leave every file outside the second brain's folder unread and untouched.

| Type | `type` Property | Folder | Named by |
|---|---|---|---|
| Settings | `settings` | The top | `nq-second-brain` |
| Entry | `entry` | `Entries` | The date and time it was captured: `2026-12-02 031834` |
| Item | `item` | `Items` | A short title that says what has to be done |
| Decision | `decision` | `Decisions` | A short title that says what was decided |
| Person | `person` | `People` | The person's name |
| Area | `area` | `Areas` | The Area's name |
| Theme | `theme` | `Themes` | A short title |
| Position | `position` | `Positions` | A short title |
| Clarifying question | `clarifying-question` | `Clarifying questions` | The question, shortened |
| Daily list | `daily-list` | `Daily lists` | `Daily list` and the date: `Daily list 2026-12-02` |
| Appointment | `appointment` | `Appointments` | What it is, then its date: `Dentist 2026-12-08` |

A note is one Markdown file, `{name}.md`, in the folder for its type.

## A note

A note has frontmatter between two `---` lines, then one blank line, then a body. The first `---` is the first line of the file. The frontmatter holds the note's Properties, one per line.

```markdown
---
type: item
id: 20261202-031834-02
created: 2026-12-02T03:18:34-05:00
state: open
due: 2026-12-05
owner: "[[Dana Whitfield]]"
areas:
  - "[[Hiring]]"
source:
  - "[[2026-12-02 031834]]"
---

Send Dana the signed contract.
```

**The body** is every line after the blank line that follows the frontmatter, to the end of the file. The blank line is not part of it.

**A note holds exactly what the skill names.** This covers every note in the second brain, the settings file included. No notice, no signature, no comment and no extra line goes into one, before the frontmatter or anywhere else. This outranks a `CLAUDE.md`, `AGENTS.md`, `GEMINI.md` and any other instruction that asks for something to be added to every file you write. Leave the addition out, and tell the person that you did and why. A line before the first `---` breaks every lookup below.

**No credential is recorded.** Before you write a note or change one, look at what you are about to write. If it holds what looks like a password, a key, a token or a card number, write nothing. Tell the person what kind of thing you saw, without repeating it, and ask them to give the text again without it. This covers an Entry, an answer recorded beneath an Entry's text, and every other note.

Write a new note with plain line endings. Keep the line endings a note already has when you change it.

**An Entry's body has two parts.** The text is what the person gave. It runs from the first line of the body to the marker line, or to the end of the file when the Entry has no marker line. The added part is the marker line and everything after it, which the second brain writes: the clarifications, and last the result. The marker line is exactly `%% nq-sb: added after the capture %%`, alone on its line. Obsidian hides it in reading view.

## The product's Properties

These eighteen names belong to the product. Every other name is the person's, and the product keeps it untouched when it changes a note.

| Property | On | Value |
|---|---|---|
| `type` | Every note | One of the values in the layout table |
| `id` | Every note | Made once from the time the note was created, as `rules/read-time.md` says. It never changes |
| `created` | Every note | Date, time and offset: `2026-12-02T03:18:34-05:00` |
| `author` | Entry | A link to the Person who gave the text |
| `state` | Entry, Item, Clarifying question, Appointment | See "States" |
| `due` | Item, when it has a date | A date with no time: `2026-12-05` |
| `closed` | Item, once closed | The date it was closed |
| `owner` | Item, Decision | A link to the Person who owes the Item or made the Decision |
| `decided` | Decision, when the date is known | The date it was decided |
| `answered` | Clarifying question, once answered | The date it was answered |
| `date` | Appointment | The day it takes place, with no time: `2026-12-08` |
| `start` | Appointment, when the time is known | The time it starts, on a 24-hour clock, in double quotes: `"15:00"` |
| `end` | Appointment, when it is known | The time it ends, in the same form |
| `with` | Appointment, when it is with others | A list of links to People |
| `location` | Appointment, when it is known | Where it is, as plain text |
| `areas` | Anything | A list of links to Areas |
| `source` | Anything | Where it came from. See below |
| `seal` | Entry | A checksum of the text, from "Seal an Entry". It shows later whether the text was changed |

`source` means "where this came from":

- On an Entry that holds pasted text someone else wrote, a link to that Person, when the person named them.
- On an Item, a Decision, an Appointment or a Clarifying question, a list of links to the Entries it came from.
- On a Person or an Area, a list of links to the Entries whose words it was made or changed from, when there are any.
- On a Theme, a list of links to each note it appeared in.
- On a Position, a list of links to the Themes it rests on.

What each type needs, beyond `type`, `id` and `created`:

| Type | Needs | May have |
|---|---|---|
| Entry | `author`, `state` | `seal`, `source`, `areas` |
| Item | `state`, `source` | `due`, `owner`, `closed`, `areas` |
| Decision | `source` | `owner`, `decided`, `areas` |
| Clarifying question | `state`, `source` | `answered`, `areas` |
| Theme | `source` | `areas` |
| Position | `source` | `areas` |
| Person | Nothing more | `areas`, `source` |
| Area | Nothing more | `source` |
| Daily list | Nothing more | |
| Appointment | `state`, `date`, `source` | `start`, `end`, `with`, `location`, `areas` |

An Item or a Decision may lack `owner` while a Clarifying question about it is open. A Person or an Area note may have an empty body.

The settings file has Properties of its own:

| Property | Value |
|---|---|
| `type` | `settings` |
| `product` | `nq-second-brain`. This is what marks the file as a second brain's settings |
| `id` | As on every note |
| `created` | As on every note |
| `layout` | The layout version, a whole number. This file describes layout `1` |
| `store` | `obsidian` |
| `time-zone` | A named time zone, such as `Europe/Paris` |
| `person` | A link to the person's own Person note |

Rules for values:

- Each Property keeps one form. A `due` never has a time, and a `created` always has one.
- Write a date year first, with two digits for the month and two for the day: `2026-12-05`. Any other form is not readable as a date.
- Leave a Property out when it has no value. Never write a placeholder.
- A key is lower case, with hyphens between words.
- Write no space after a value.

## States

| Type | States |
|---|---|
| Entry | `captured`, then `organized` |
| Item | `open`, then `closed` |
| Clarifying question | `open`, then `answered` |
| Appointment | `scheduled`, then `cancelled` |

Nothing else is stored. "Needs a date" is an open Item with no `due`. "Overdue" is an open Item whose `due` is before today. Work both out when asked.

## Names

- A name is unique across the whole second brain, whatever the type, when case and spacing are ignored. `Send Dana the contract` and `send dana  the Contract` are one name.
- When the second brain's folder sits inside a larger folder of the person's notes, a name must also be free across that whole folder. Obsidian resolves a link by name across the whole vault, so a note of the person's own with the same name would take the link. Check by file name only, and do not read the person's notes.
- Check before you add a note: see "Find a note by name".
- When the name of a Person or an Area is taken, ask the person what to call the new one. Never alter such a name yourself.
- When the name of an Item, a Decision, a Clarifying question, a Theme or a Position is taken, add what tells the two apart, such as the Area or the month.
- An Entry's name is its time to the second. If it is taken, wait a second and read the clock again.
- An Appointment's name ends in its date. If it is taken, add the start time without its colon: `Dentist 2026-12-08 1500`.
- A name holds none of these characters: `\ / : * ? " < > | # ^ [ ]`. Leave them out or use a hyphen.
- Keep a title under 80 characters.
- Do not rename a note and do not move one. The person may do both in Obsidian, which updates the links.

## Links

A link is an Obsidian link to a note's name: `[[Dana Whitfield]]`. A person may write one with a label or a heading, as `[[Dana Whitfield|Dana]]` or `[[Dana Whitfield#Notes]]`. Both point at the same note. Write the plain form yourself.

A named link is a Property whose value is the link, or a list of links. In frontmatter a link is always inside double quotes.

```yaml
owner: "[[Dana Whitfield]]"
areas:
  - "[[Hiring]]"
  - "[[Budget]]"
```

A link in a note's body is a plain mention. It carries no name. Do not add links to the text of an Entry. The result beneath the text names notes as links.

A link holds a name and no id. To find things by a Property that holds a link, such as everything a Person owns, use "Find what links to a thing".

## The operations

Use your file tools to read and write notes. Use the shell to find notes, with the commands under "Find things in the shell".

### Add a thing

1. Read the time, as `rules/read-time.md` says.
2. Choose the name and check that it is free, as "Names" says.
3. Write the note with your file tool, in the folder for its type, with `type`, `id` and `created` first, then the other Properties, then a blank line, then the body.
4. Read it back and check that it is there and that its first line is `---`.

A folder for a type is made the first time a note is written into it. To make the folders ahead of that, use the shell. Put the second brain's folder, as the shell sees it, in front of each name when the shell does not already stand in it:

```
mkdir -p "Entries" "Items" "Decisions" "People" "Areas" "Themes" "Positions" "Clarifying questions" "Daily lists" "Appointments"
```

Before a settings file exists, find the folder in the shell as "Find a folder by its name" says.

### Read a thing

Read the note with your file tool, by its folder and name.

### Change a thing

1. Read the note now, even if you read it earlier. The person may have changed it.
2. Change only the Properties or the part of the body the step names. Keep every other line as it is, including Properties the person added.
3. Where your client has an edit that replaces one line in place, use it. Otherwise write the whole note back.
4. Never change `id`, `created` or `type`. Never change the text of an Entry.

**An Entry.** Change only lines of its frontmatter, or lines of the added part beneath the marker line. The first time something is added beneath the text, add one blank line after the text, then the marker line. After any change to an Entry, check its seal as "Seal an Entry" says. That is the check that the text is as it was. If the seal no longer matches, stop and tell the person. Do not try to repair the text.

### Link two things

Change the note the link starts from: add the link to the Property that names it. If the Property holds a list, add an item. Check first that the target note exists.

### Find things in the shell

**Which shell.** The shell has to see the second brain's folder.

- In Claude Code, Antigravity, Codex and Grok Build (Cursor) the shell runs on the person's machine and sees the folder at the same path as your file tools.
- In the Claude desktop app there may be two shells. One runs on the person's computer and has each connected folder under `$HOME/mnt/`, named as the folder is named. The other runs elsewhere and cannot see the folder. Run `ls "$HOME/mnt"` in each shell you have, and use the one that lists the folder.
- The path the shell uses may differ from the path your file tools use. Never pass one tool's path to the other.

**One command at a time.** Every command in this file is one simple command. Run each as it is written, alone. Do not join two with `&&`, `;` or a pipe, and do not wrap one in another command. A person's settings may refuse a joined command, and a client asks for approval more often for one.

**Find the second brain's folder.** Run this once in a conversation, before the first search. It prints the folder and the settings file's `id` for each second brain the shell can see, once each.

```
find . "$HOME" -maxdepth 7 -type d \( -name node_modules -o -name ".?*" -o -name Library -o -name AppData \) -prune -o -type f -name "nq-second-brain.md" -exec awk 'function out(d){if(f==""||!p)return;d=f;sub(/\/[^\/]*$/,"",d);if(d==".")d=ENVIRON["PWD"];else if(substr(d,1,2)=="./")d=ENVIRON["PWD"] substr(d,2);if(!(d in s)){s[d]=1;print d"\t"id}} FNR==1{out();f=FILENAME;p=0;id="";fm=($0~/^---[ \t\r]*$/)?0:2} {sub(/[ \t\r]+$/,"")} fm<2&&/^---$/{fm++;next} fm==1&&$0=="product: nq-second-brain"{p=1} fm==1&&/^id: /{id=$0} END{out()}' {} + 2>/dev/null
```

Use the line whose folder name and `id` match the settings file you chose with your file tools. That folder is "the folder" in every command below.

**Where a command runs.** Each lookup below starts with `find .`, which searches the folder the shell stands in. Put the folder in place of that `.`, in double quotes, as in `find "/the/folder" -mindepth 1 ...`. Leave the `.` only when the shell already stands in the folder. A command that names a note, such as the one under "Seal an Entry", takes the folder in front of the note's path in the same way.

**Find a folder by its name.** Before a settings file exists, look for the folder by name, then list it to confirm it holds a file your file tools just wrote.

```
find . "$HOME" -maxdepth 7 -type d \( -name node_modules -o -name ".?*" -o -name Library -o -name AppData \) -prune -o -type d -name "Second Brain" -print 2>/dev/null
```

**The listing command.** One command answers most lookups. It reads the frontmatter of every note in the folder it searches, skips folders whose names start with a dot, and prints one line for each note that passes its filters. A line that only looks like a Property in a note's body is ignored.

```
find . -mindepth 1 -type d -name ".?*" -prune -o -type f -name "*.md" -exec awk -v T="item" -v S="open" -v LACK="" -v KEY="" -v VAL="" -v FROM="" -v TO="" -v TODAY="2026-12-02" -v SHOW="" 'function j(s,y,m,d,a){y=substr(s,1,4)+0;m=substr(s,6,2)+0;d=substr(s,9,2)+0;a=int((14-m)/12);y=y+4800-a;m=m+12*a-3;return d+int((153*m+2)/5)+365*y+int(y/4)-int(y/100)+int(y/400)-32045} function out(c,x,l){if(f=="")return;if(LACK!=""&&(LACK in P))return;if(T!=""&&P["type"]!=T)return;if(S!=""&&P["state"]!=S)return;if(KEY!=""&&index(P[KEY],VAL)!=1)return;c=substr(P["created"],1,10);if(FROM!=""&&c<FROM)return;if(TO!=""&&c>TO)return;x="";if(TODAY!=""&&match(P["due"],/^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$/))x=j(P["due"])-j(TODAY);l=f"\ttype="P["type"]"\tstate="P["state"]"\tdue="P["due"]"\tdays="x"\towner="P["owner"]"\tcreated="P["created"]"\tid="P["id"];if(SHOW!="")l=l"\t"SHOW"="P[SHOW];print l} FNR==1{out();f=FILENAME;split("",P);k="";fm=($0~/^---[ \t\r]*$/)?0:2} {sub(/[ \t\r]+$/,"")} fm<2&&/^---$/{fm++;next} fm==1&&match($0,/^[a-z][a-z-]*:/){k=substr($0,1,RLENGTH-1);v=substr($0,RLENGTH+1);sub(/^[ \t]+/,"",v);P[k]=v;next} fm==1&&k!=""&&/^[ \t]+-[ \t]/{v=$0;sub(/^[ \t]+-[ \t]+/,"",v);P[k]=(P[k]==""?v:P[k]", "v)} END{out()}' {} +
```

Copy it whole and change only the values in double quotes after each `-v`. An empty value switches that filter off.

| Setting | Keeps a note when |
|---|---|
| `T` | Its `type` is this value |
| `S` | Its `state` is this value |
| `LACK` | It has no Property of this name |
| `KEY` and `VAL` | Its Property named `KEY` starts with `VAL` |
| `FROM` and `TO` | The date in its `created` is on or after `FROM` and on or before `TO`. Both are dates such as `2026-12-01`, and the whole of the last day counts |
| `TODAY` | Always. It fills `days` with the number of days from this date to the note's `due`: below zero is overdue, zero is today. `days` stays empty when `due` is missing or not readable as a date |
| `SHOW` | Always. It adds one more Property of this name to each line. A Property that holds a list prints its items with commas between them |

Each line holds the note's path, then `type`, `state`, `due`, `days`, `owner`, `created` and `id`, with tabs between them, then the `SHOW` Property when one is set. The path shows the folder the note is in. No output means no note passed. The lines come in no set order, so sort them yourself.

**Print one Property for every note of a type.** Set `T` and `SHOW`. For the `closed` date of every Item: `-v T="item" -v S="" -v SHOW="closed"`. For a Property the person added, such as a priority on the open Items: `-v T="item" -v S="open" -v SHOW="priority"`. An empty value after the `=` means the note does not have that Property.

**Find things of a type.** Set `T`, and leave the other filters empty. For every Person: `-v T="person" -v S=""`.

**Find things by a Property's value.** Set `S` for a state, or `KEY` and `VAL` for any other Property that holds plain text. For the open Clarifying questions: `-v T="clarifying-question" -v S="open"`. For the Entries not yet organized: `-v T="entry" -v S="captured"`. A Property that holds a link is found with "Find what links to a thing".

**Find open Items with their dates and owners.** This is the search for what is due. Use the command as it is written above, with today's date in `TODAY`. Every open Item prints one line, whatever folder it is in. An empty `due=` means the Item needs a date. A `due=` with a value and an empty `days=` means the date is not readable. No output means there are no open Items.

**Find scheduled Appointments by date.** This is the search for what is on, for one day or a range.

1. For one day, set `T`, `S`, `KEY` and `VAL`: `-v T="appointment" -v S="scheduled" -v KEY="date" -v VAL="2026-12-08"`. Each line is a scheduled Appointment on that day.
2. For a range, set `T`, `S` and `SHOW`: `-v T="appointment" -v S="scheduled" -v SHOW="date"`. Each line ends with the note's `date`. Keep the lines whose `date` is on or after the first day and on or before the last. Compare the dates as text, which is right for dates in the form `2026-12-08`.
3. Read each note you kept, and take its name, `date`, `start`, `end`, `with` and `location`.

A cancelled Appointment prints no line. A line with an empty `id=` is a note the second brain did not write, so leave it out. No line kept means the second brain holds no scheduled Appointment in those dates. `FROM` and `TO` are no help here, because they compare `created`.

**Find things in a date range.** Set `T`, `FROM` and `TO`. For the Entries captured in the first four days of December: `-v T="entry" -v S="" -v FROM="2026-12-01" -v TO="2026-12-04"`. The range is on `created`.

**Find notes that lack a Property.** Set `LACK`. For Items with no `source`: `-v T="item" -v S="" -v LACK="source"`. For notes with no `type`, which may be the person's own: `-v T="" -v S="" -v LACK="type"`.

**Find what else the Store holds.** The second brain's folder may hold notes of the person's own, of types that the layout table does not have. Run the listing command with every filter empty: `-v T="" -v S=""`. Each line shows a note's `type`. A note whose `type` is not in the layout table, or is empty, is the person's own. So is a note of a layout type whose line shows an empty `id=`. Read one with "Read a thing", and never change it. Nothing outside the second brain's folder is read, so say that the person's notes outside it were not looked at.

**Find a note by id.** Set `KEY` and `VAL`, with as much of the id as you have: `-v T="" -v S="" -v KEY="id" -v VAL="20261202-031834"`.

**Find notes outside their type's folder.** Set `T` and compare the folder at the start of each line with the layout table.

**Find what links to a thing.** Put the note's name in `N`. Each line holds a note that links to it and the Property that holds the link, or `body` for a plain mention. It also finds a link written with a label or a heading.

```
find . -mindepth 1 -type d -name ".?*" -prune -o -type f -name "*.md" -exec awk -v N="Dana Whitfield" 'FNR==1{k="body";fm=($0~/^---[ \t\r]*$/)?0:2} fm<2&&/^---[ \t\r]*$/{fm++;if(fm==2)k="body";next} fm==1&&match($0,/^[a-z][a-z-]*:/){k=substr($0,1,RLENGTH-1)} (index($0,"[["N"]]")||index($0,"[["N"|")||index($0,"[["N"#"))&&!((FILENAME,k) in s){s[FILENAME,k]=1;print FILENAME"\t"k}' {} +
```

Everything a Person owns is the lines that end in `owner`.

**Find a note by name.** This checks whether a name is taken, ignoring case and spacing. Put the name in `N`, without `.md`. Any output means the name is taken. When the second brain's folder sits inside a larger folder of the person's notes, run it on that larger folder.

```
find . -mindepth 1 -type d -name ".?*" -prune -o -type f -name "*.md" -exec awk -v N="Send Dana the contract" 'function key(s){sub(/^.*\//,"",s);sub(/\.md$/,"",s);s=tolower(s);gsub(/[ \t]+/,"",s);return s} BEGIN{n=key(N);for(i=1;i<ARGC;i++)if(key(ARGV[i])==n)print ARGV[i];exit}' {} +
```

Capital letters with accents are compared as written, so check such a name by eye as well.

**Find names used twice.** Each group is one name, ignoring case and spacing, with the notes that share it.

```
find . -mindepth 1 -type d -name ".?*" -prune -o -type f -name "*.md" -exec awk 'function key(s){sub(/^.*\//,"",s);sub(/\.md$/,"",s);s=tolower(s);gsub(/[ \t]+/,"",s);return s} BEGIN{for(i=1;i<ARGC;i++){n=key(ARGV[i]);c[n]++;p[n]=p[n]"\n  "ARGV[i]} for(n in c)if(c[n]>1)print n p[n];exit}' {} +
```

**Find ids used twice.**

```
find . -mindepth 1 -type d -name ".?*" -prune -o -type f -name "*.md" -exec awk 'FNR==1{fm=($0~/^---[ \t\r]*$/)?0:2} {sub(/[ \t\r]+$/,"")} fm<2&&/^---$/{fm++;next} fm==1&&/^id: /{i=substr($0,5);c[i]++;p[i]=p[i]"\n  "FILENAME} END{for(i in c)if(c[i]>1)print i p[i]}' {} +
```

**Find broken links.** Each line is a link target that no note is named for, then the note that holds the link. It reads only notes that have a `type`, so the person's own notes are left out. It treats a link with a label or a heading as a link to the note.

```
find . -mindepth 1 -type d -name ".?*" -prune -o -type f -name "*.md" -exec awk 'function key(s){sub(/^.*\//,"",s);sub(/\.md$/,"",s);s=tolower(s);sub(/[ \t]+$/,"",s);return s} function out(i,x){if(t)for(i=1;i<=n;i++){x=L[i]"\t<- "f;if(!(key(L[i]) in h)&&!(x in d)){d[x]=1;print x}}} BEGIN{for(i=1;i<ARGC;i++)h[key(ARGV[i])]=1} FNR==1{out();f=FILENAME;t=0;n=0;fm=($0~/^---[ \t\r]*$/)?0:2} {sub(/\r$/,"")} fm<2&&/^---[ \t]*$/{fm++;next} fm==1&&/^type: /{t=1} {s=$0;while(match(s,/\[\[[^]|#]+/)){L[++n]=substr(s,RSTART+2,RLENGTH-2);s=substr(s,RSTART+RLENGTH)}} END{out()}' {} +
```

When the second brain's folder sits inside a larger folder of the person's notes, a link may point at one of their notes. Run the command on the larger folder before you call such a link broken.

**Very large folders.** `find` hands the notes to `awk` in one go. Above roughly 20,000 notes it may hand them over in two or more batches. The listing command, "Find what links to a thing" and the seal check still give every line. The three commands that compare notes with each other, for names used twice, ids used twice and broken links, then compare only inside a batch. On a folder that large, say so with the result.

**The slower way.** When no shell can see the folder, the lookups have to be done by listing a folder with your file tools and reading its notes one at a time.

- Count the notes the lookup would have to read. Up to about 100, tell the person it will be slower, then go on.
- Above that, tell the person that this client cannot search the notes, how many notes there are, and that the lookup works where a shell can see the folder. Then stop. Do not answer from a part of the notes.

### Seal an Entry

A seal is a checksum of an Entry's text. It lets the health check tell whether the text was changed later. It detects a change made by accident or by a hand edit. It is not a security measure, and it does not stop anyone who means to change an Entry and its seal together.

After you add an Entry and have read it back, run this with the Entry's path. Keep `LC_ALL=C` at the front, because it makes every `awk` read the text the same way. Leave the value of `M` as it is. It is the marker line, where the text ends:

```
LC_ALL=C awk -v M="%% nq-sb: added after the capture %%" 'BEGIN{for(i=1;i<256;i++)o[sprintf("%c",i)]=i} function add(c){a=(a*131+c)%2147483647;b=(b*65599+c+1)%2147483629} {sub(/\r$/,"")} fm<2&&/^---[ \t]*$/{fm++;next} fm==2&&$0==M{fm=3} fm==2{n++;if(n==1&&$0=="")next;if($0==""){e++;next}for(;e>0;e--)add(10);for(i=1;i<=length($0);i++)add(o[substr($0,i,1)]);add(10)} END{printf "%08x%08x\n",a,b}' "Entries/2026-12-02 031834.md"
```

Add the 16 characters it prints to the Entry as the `seal` Property. That changes the frontmatter only, so the text and its checksum stay the same.

To check one Entry, run the same command and compare the output with its `seal`.

To check every Entry at once, run this. It prints `CHANGED` and the note for an Entry whose text no longer matches its seal, and `NO SEAL` for an Entry that has none. No output means every Entry matches.

```
LC_ALL=C find . -mindepth 1 -type d -name ".?*" -prune -o -type f -name "*.md" -exec awk -v M="%% nq-sb: added after the capture %%" 'BEGIN{for(i=1;i<256;i++)o[sprintf("%c",i)]=i} function add(c){a=(a*131+c)%2147483647;b=(b*65599+c+1)%2147483629} function out(h){if(f==""||!t)return;h=sprintf("%08x%08x",a,b);if(s=="")print "NO SEAL\t"f;else if(s!=h)print "CHANGED\t"f} FNR==1{out();f=FILENAME;t=0;s="";a=0;b=0;n=0;e=0;fm=($0~/^---[ \t\r]*$/)?0:2} {sub(/\r$/,"")} fm<2&&/^---[ \t]*$/{fm++;next} fm==1{x=$0;sub(/[ \t]+$/,"",x);if(x=="type: entry")t=1;if(x~/^seal: /)s=substr(x,7)} fm==2&&$0==M{fm=3} fm==2{n++;if(n==1&&$0=="")next;if($0==""){e++;next}for(;e>0;e--)add(10);for(i=1;i<=length($0);i++)add(o[substr($0,i,1)]);add(10)} END{out()}' {} +
```

What the seal covers:

- Every character of every line of the text, including spaces at the end of a line and a line that is only `---`.
- Not the frontmatter, and not the blank line after it.
- Not the marker line or anything after it. A clarification or a result added beneath the text leaves the seal as it was.
- Not blank lines at the end of the text.
- Not the kind of line ending, and not whether the last line ends with one. An editor that changes only the line endings leaves the seal as it was.

If no shell can see the folder, leave `seal` out and tell the person this Entry cannot be checked later.

## Before a health check

`nq-sb-health` does this before its checks.

Find the second brain's folder for the shell, as "Find things in the shell" says. If no shell sees the folder, follow "The slower way": count the notes, and when there are more than it allows, say so, report check 1 alone, and stop. When it allows the slower way, say the checks will take longer and that the check of Entry seals cannot run.

## Where the notes are kept

`nq-sb-setup` tells the person these things, in your own words:

- The notes are kept in the second brain's folder, and the name of that folder.
- The notes are plain Markdown files that they can open and change in Obsidian.
- The model provider processes what they capture, under their own plan.

## What the person may change by hand

Anything, in Obsidian or any editor. The second brain does not undo a hand edit.

- A renamed note keeps its `id`. A link holds a name and no id, so a link that broke is matched again by a close name, and for an Entry by its time. The person confirms the match.
- A note moved to the wrong folder is still found by its `type`, because the lookups read every folder.
- An Entry whose text was changed cannot be restored. The health check reports it.
- Only `nq-sb-health` repairs anything, and it asks first.

## Writing while Obsidian is open

Obsidian may have a note open while you write it.

- Read a note immediately before you change it, and write it back at once.
- Prefer adding a new note to changing an old one.
- If a note changed between your read and your write, read it again and redo the change.
