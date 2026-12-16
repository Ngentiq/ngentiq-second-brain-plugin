<!-- Copyright (c) 2026 Ngentiq LLC. All rights reserved. -->

# Read the time

You do not know the current date or time. Never take either from memory, from the conversation or from a guess. Read the clock each time a step needs the time.

## 1. Read the clock

Take the time zone from the `time-zone` Property of the settings file. During setup, before a settings file exists, use the zone the person just gave.

**On a hive Store.** Call the hive's `who_am_i` tool with `timeZone` set to `<zone>`. Read `localTime` from the result, which has the form `2026-12-02T03:18:34-05:00`. No shell tool is needed. If the hive is an older version whose `who_am_i` returns no `localTime`, fall back to the shell command below. If neither `localTime` nor a shell is available, stop and tell the person that you cannot read the clock.

**On a folder Store, or as fallback on an older hive.** Run this with your shell tool, with the zone in place of `<zone>`:

```
TZ="<zone>" date "+%Y-%m-%dT%H:%M:%S%z"
```

Some clients have more than one shell. Any of them will do for the time.

## 2. Check the answer

The hive's `localTime` looks like `2026-12-02T03:18:34-05:00`, and the shell output looks like `2026-12-02T03:18:34-0500`. Stop and tell the person what you saw when any of these holds:

- The zone is missing or empty. Without a zone a shell answers in its own zone, which may be a different day.
- `who_am_i` refused the zone, or the shell command failed or printed nothing.
- The offset is `+00:00` or `+0000` and the zone is not one that is on UTC at this date. That means the clock does not know the zone.
- The date is years away from any date the conversation gives.

Do not go on to write a note with a time you could not read.

## 3. Use it

| Use | Form | Example |
|---|---|---|
| A `created` Property | Date, time and offset, with a colon in the offset | `2026-12-02T03:18:34-05:00` |
| A `due`, `closed` or `decided` Property | Date only | `2026-12-02` |
| "Today", for what is due | The date part | `2026-12-02` |
| An id | Date and time with no punctuation, then a two-digit count | `20261202-031834-01` |
| An Entry's name | Date, a space, then the time with no punctuation | `2026-12-02 031834` |

One read is enough for one step that writes several notes. Give each note written from that read the next count in its id: `-01`, `-02` and so on. Read the clock again for the next step.

Two ids must never be the same. If a new read gives the same second as an earlier read in this conversation, carry the count on from where the earlier one stopped.

## 4. Work with dates

Do not count days, add days or work out a weekday in your head. Ask the shell, with the commands below. They need only `awk`, so they give the same answer in every shell and in every time zone.

**The weekday of a date, and a date some days later.** Put the date in `D` and the number of days to add in `N`. It prints the weekday of `D` as a number, where 1 is Monday and 7 is Sunday, then the date `N` days after `D`. A negative `N` goes back.

```
awk -v D="2026-12-02" -v N=14 'function j(s,y,m,d,a){y=substr(s,1,4)+0;m=substr(s,6,2)+0;d=substr(s,9,2)+0;a=int((14-m)/12);y=y+4800-a;m=m+12*a-3;return d+int((153*m+2)/5)+365*y+int(y/4)-int(y/100)+int(y/400)-32045} function g(J,a,b,c,d,e,m){a=J+32044;b=int((4*a+3)/146097);c=a-int(146097*b/4);d=int((4*c+3)/1461);e=c-int(1461*d/4);m=int((5*e+2)/153);return sprintf("%04d-%02d-%02d",100*b+d-4800+int(m/10),m+3-12*int(m/10),e-int((153*m+2)/5)+1)} BEGIN{print j(D)%7+1, g(j(D)+N)}'
```

For `2026-12-02` and `14` it prints `3 2026-12-16`: a Wednesday, and the date two weeks later.

**A day named in the text, such as "Friday".** Work it out from the date the text was given, in three steps.

1. Run the command with `N=0` to get the weekday number of that date. Call it `u`.
2. Take the number of the day named, where Monday is 1 and Sunday is 7. Call it `t`. The days to add are `t - u` when that is above zero, and `t - u + 7` when it is below zero.
3. Run the command again with that number as `N`, and tell the person which date you took the day to mean.

When `t` equals `u`, the day named is the same weekday as the date itself. That could mean that day or a week later, so ask. Ask too for any wording beyond a plain day name, such as "next Friday", "this Friday", "end of the week" or "in a couple of weeks".

**The days from today to each of several dates.** Put today's date in `T` and the dates in `L`, with a space between them. It prints each date with its count: below zero is that many days before today, and zero is today.

```
awk -v T="2026-12-02" -v L="2026-11-18 2026-12-05" 'function j(s,y,m,d,a){y=substr(s,1,4)+0;m=substr(s,6,2)+0;d=substr(s,9,2)+0;a=int((14-m)/12);y=y+4800-a;m=m+12*a-3;return d+int((153*m+2)/5)+365*y+int(y/4)-int(y/100)+int(y/400)-32045} BEGIN{n=split(L,a," ");for(i=1;i<=n;i++)print a[i], j(a[i])-j(T)}'
```

For those dates it prints `2026-11-18 -14` and `2026-12-05 3`. Give every date in one run, not one run for each.

These commands read a date only in the form `2026-12-02`. A date in any other form is not readable. Say so, and do not work it out by hand.

If no shell will run `awk`, work the date out by hand, say that you did, and show the result for the person to confirm before you write it.
