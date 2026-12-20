<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# The settings file

The content of the settings of a second brain. In a Store that is a folder, they are the Markdown file `nq-second-brain.md` in the second brain's folder. In the ngentiq hive, they are a note of the Member who is signed in, with the title that "The settings" in `stores/hive.md` gives. The content is the same in both. `SKILL.md` names this file from the steps that write notes. Where the settings sit, how a note is written and how a link is quoted are in the Store's reference file.

## Content

The Properties and their order are fixed. The values of `id`, `created`, `store`, `time-zone` and `person` below are examples. Replace each with the real value, as the table says.

```markdown
---
type: settings
id: 20261202-091834-01
created: 2026-12-02T09:18:34+01:00
product: nq-second-brain
layout: 1
store: obsidian
time-zone: Europe/Paris
person: "[[Dana Whitfield]]"
---
```

The settings have no body. The first line is `---`, and nothing follows the closing `---` line.

## Values

| Property | Value |
|---|---|
| `type` | `settings` |
| `id` | Made from the clock read of the step that adds the Person note, as `rules/read-time.md` says, with the count `-01` |
| `created` | The same clock read, in the form of `rules/read-time.md` for a `created` Property. Its offset is the one the clock gave for the person's zone |
| `product` | `nq-second-brain` |
| `layout` | `1` |
| `store` | The Store that setup settled on: `obsidian` for a folder of Markdown files, or `hive` for the ngentiq hive |
| `time-zone` | The named zone the person confirmed |
| `person` | A quoted link to the person's own Person note, by its name alone |

## Counts for the ids

One clock read serves the settings file and the person's own Person note. The settings file takes the count `-01`. The Person note takes `-02`, when this run adds it. The Entries and the Area notes of a setup come later, and each takes its `id` from the clock read of its own step, as `rules/read-time.md` says.

A note that an earlier run wrote keeps the `id` it has.

Never write a path into the settings.
