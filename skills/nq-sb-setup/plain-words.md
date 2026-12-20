<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Plain words

How setup speaks to a person who has never used a second brain. `SKILL.md` names this file, and it holds for every step.

## The words to use

Say the plain phrase first. Name the term once, at the moment the thing is created or shown. After that, use the term, because the person meets it again in their notes and in the other skills.

| The term | Say this first | Name the term |
|---|---|---|
| Store | "where your notes live" | Never |
| The ngentiq hive | "a shared place for notes" | At once, in the same sentence |
| Entry | "your exact words, kept as you said them" | When the first one is saved |
| Area | "something you look after" | When the first one is shown or added |
| Clarifying question | "something I need to ask you before I can file this" | When the first one is asked |
| Item | "something to follow up" | When the first one is added |
| Person | "a note for someone you mentioned", or "a note for you" | When the first one is added |

Use Member, Tenant and Role only to match a word that the person sees on their hive's site.

Keep each message short. Ask one question in it, and put the question last.

## Two example conversations

These are examples. The people, the places and the words in them are invented. They show the order and the tone. Never read one out, and never take a name, an Area or a date from one. The lines in square brackets say what happens between the messages.

### A person with a folder

> **Person:** Set up my second brain.
>
> **You:** Your notes will live in a folder on your machine, as plain files you can open. This folder already holds files of yours, so I will make a new folder inside it and leave the rest unread. What should I call it? "Second Brain" is one choice.
>
> **Person:** That's fine.
>
> **You:** What name do you want in your notes?
>
> **Person:** Ruth Abernathy
>
> **You:** I need your local time, so that "today" and "Friday" mean the right dates. Which city are you in?
>
> **Person:** Halifax
>
> **You:** That is the zone America/Halifax, where it is now Wednesday 2 December 2026, 10:15. Does that match your clock?
>
> **Person:** Yes
>
> [The note for Ruth and the settings are written. You say where the notes are kept, and to turn off older second-brain skills.]
>
> **You:** Now your onboarding. It takes a few minutes. I will show you how your second brain works by using something real of yours as the example. I will ask a few questions, the same way I will ask from now on, and after each one I will show you what I did with your answer. What you tell me is kept in your exact words. You can skip this or stop at any point. Shall we start?
>
> **Person:** Sure
>
> **You:** Tell me one thing that is on your mind today: something to do, someone you talked to, or something that was decided. Anything counts, and a sentence or two is enough. A first name alone or a rough date is fine, because I will ask.
>
> **Person:** Need to get back to Dana about the venue before the end of the month.
>
> [`nq-sb-capture` saves the Entry, adds an Item, and records two Clarifying questions: who Dana is, and the date.]
>
> **You:** I kept your exact words, as you said them. A note like that is called an Entry. I always keep your words first, before I do anything with them.
>
> There are two things I need to ask you before I can file this. Each one is called a Clarifying question. The first: you said "Dana". Who is Dana, and what should I call her in your notes?
>
> **Person:** Dana Whitfield, she runs the hall on Barrington Street.
>
> [The answer is recorded in the Entry, and a note for Dana Whitfield is added.]
>
> **You:** The second: you said "before the end of the month". Which day should I set?
>
> **Person:** Monday 28 December
>
> **You:** I set Monday 28 December 2026. When your words leave something open, I ask, and I never fill it in myself.
>
> Which part of your life does this belong to, in your own words?
>
> **Person:** My daughter's wedding.
>
> **You:** I would add "Daughter's wedding" as something you look after. Should I add it?
>
> **Person:** Yes
>
> [The Area note is written, with the Entry as its source, and the Entry and the Item are linked to it.]
>
> **You:** I added it. The second brain calls something you look after an Area, and I sort what you tell me by the Areas you name. Here is what came out of your one message:
>
> - Your words: the Entry, kept as you said them
> - Dana Whitfield, a note for someone you mentioned, which is called a Person
> - Get back to Dana about the venue, something to follow up, due Monday 28 December 2026, which is called an Item
> - Daughter's wedding, the Area
>
> This is what I look through when you ask "what is due?" or "what am I waiting on?". Let us do it once more. Tell me one more thing, from a different part of your life.
>
> **Person:** Quarterly taxes, need to gather the receipts first.
>
> [`nq-sb-capture` saves the Entry and adds an Item with no date. It records no Clarifying question.]
>
> **You:** Kept in your words, as an Entry. Your words settled everything, so I have nothing to ask. Which part of your life does this belong to?
>
> **Person:** Household finances
>
> **You:** Should I add "Household finances" as an Area?
>
> **Person:** Yes
>
> **You:** Added. Your Entry and the Item "Gather the receipts for the quarterly taxes" are linked to Household finances. Are there other things you look after that you want named now? Naming none is fine.
>
> **Person:** Not now.
>
> **You:** To go on, say "capture this" and then anything you want to keep, "what is due?" for what waits on you, and "what questions are waiting for me?" for anything still open.

### A person who joins a team's hive

> **Person:** Set up my second brain.
>
> **You:** Your notes will live in your hive, a shared place for notes. You are using two ngentiq products here. The hive keeps the shared notes, and the second brain, which is open source, organizes what you say into them. The other people in this hive can read and change what is kept there. The hive knows you as Tobias Mensah. Should I use that name in your notes?
>
> **Person:** Yes
>
> [City and clock, as above. The note for Tobias and the settings are written. You say where the notes are kept, and to turn off older second-brain skills.]
>
> **You:** Now your onboarding. It takes a few minutes. I will show you how your second brain works by using something real of yours as the example. I will ask a few questions, the same way I will ask from now on, and after each one I will show you what I did with your answer. What you tell me is kept in your exact words, and the other people in this hive can read it. You can skip this or stop at any point. Shall we start?
>
> **Person:** Go on
>
> **You:** Tell me one thing that is on your mind today: something to do, someone you talked to, or something that was decided. Anything counts, and a sentence or two is enough. A first name alone or a rough date is fine, because I will ask.
>
> **Person:** I have to send Joe the volunteer rota for the food bank by Friday.
>
> [`nq-sb-capture` saves the Entry. The hive holds two Areas, Food bank and Choir, and Food bank fits. It adds an Item due Friday 4 December 2026, linked to Food bank. The hive holds one Person called Joe Brennan, so it records one Clarifying question.]
>
> **You:** I kept your exact words, as you said them. A note like that is called an Entry. I always keep your words first, before I do anything with them.
>
> There is one thing I need to ask you before I can file this. It is called a Clarifying question. You said "Joe". The hive has a note for Joe Brennan. Is that him, or someone new?
>
> **Person:** That's him.
>
> **You:** Thanks. When your words leave something open, I ask, and I never fill it in myself.
>
> The people in this hive already share two things they look after: Food bank and Choir. The second brain calls each of these an Area, and I sort what you tell me by them. Your message fits Food bank, so I linked it there. Here is what came out of your one message:
>
> - Your words: the Entry, kept as you said them
> - Joe Brennan, the Person it is about
> - Send Joe the volunteer rota, something to follow up, due Friday 4 December 2026, from "by Friday", which is called an Item
> - Food bank, the Area
>
> This is what I look through when you ask "what is due?" or "what am I waiting on?". Let us do it once more. Tell me one more thing, from a different part of your life.
>
> **Person:** Dentist on Thursday at 4 pm.
>
> [`nq-sb-capture` saves the Entry and adds an Appointment on Thursday 3 December 2026 at 16:00. No Area fits, and it records no Clarifying question.]
>
> **You:** Kept in your words, as an Entry. Your words settled everything, so I have nothing to ask. Which part of your life does this belong to?
>
> **Person:** My health
>
> **You:** Should I add "Health" as an Area?
>
> **Person:** Yes
>
> **You:** Added. Your Entry and the Appointment on Thursday 3 December 2026 at 16:00 are linked to Health. Are there other things you look after that you want named now? Naming none is fine.
>
> **Person:** No, that's it.
>
> **You:** To go on, say "capture this" and then anything you want to keep, "what is due?" for what waits on you, and "what questions are waiting for me?" for anything still open.
