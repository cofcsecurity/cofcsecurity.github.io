# Spring 2027 Plan

As of Dec 11 2026. All meetings run **5:30–7:30 PM** in **Simons Center for the Arts, Room 281**. Updates are posted on [Discord](https://discord.gg/uBCwjeG).

**Goal:** a mix of competition prep, cybersecurity topic meetings, and general CS/programming sessions — with much more use of the improved cyber range. Two competitions anchor the semester: the SECCDC qualifier in February and PCDC in April.

> Status: `data/schedule.yaml` now carries the Spring 2027 schedule (Fall 2026 moved to `content/schedule/archive.md`). Two things to confirm when the SECCDC qualifier date is announced: the flex week below, and the room.

---

## Hard dates (CofC academic calendar)

Source: [charleston.edu/registrar/calendar](https://charleston.edu/registrar/calendar/)

- Spring semester: **Jan 11 – May 4**. Last day of full-semester classes Mon Apr 26 → **last meeting Thu Apr 22**. Nothing is scheduled after classes end (Reading Day is Tue Apr 27; finals Apr 28 – May 4).
- **Spring break: Feb 27 – Mar 7** — no meetings. Mar 2 and Mar 4 are marked `skipped` in `schedule.yaml`.
- Holidays all fall on Mon/Fri, so no Tue/Thu meeting is lost: MLK Mon Jan 18, Presidents' Day Mon Feb 15, Good Friday Fri Mar 26.
- Attendance dips to plan around: Express I finals **Feb 25–26** (week 14 kept light), midterm season ~**Mar 8**, Express II ends **Apr 21** (week 24 kept light).

## Competitions

| Event | When | Where | Notes |
|---|---|---|---|
| **SECCDC qualifier** | February 2027, TBA | TBA | Pattern says the first or second weekend — CofC competed Sat Feb 7, 2026. Qualifies for the SECCDC regional. |
| SECCDC regional | **Mar 12–14, 2027** | TBA (2026 was USF, Tampa) | Only if the team advances. Winner auto-qualifies for NCCDC (April 2027). |
| **PCDC** (Palmetto Cyber Defense Competition) | **Apr 10–12, 2027** — confirmed | Trident Technical College, Bldg 920, North Charleston | Colleges compete **Sun Apr 11**; Southeast Regional Collegiate HackWarz runs Sat Apr 10. |

History behind the timing: PCDC ran **Apr 12–14, 2025** and **Apr 11–13, 2026** (second weekend of April, Sat–Mon); the 2027 dates are confirmed on [pcdc-sc.com](https://pcdc-sc.com). The SECCDC 2026 regional ran **Mar 21–22** ([seccdc.org](http://seccdc.org)); the 2027 regional (Mar 12–14) is confirmed there too. Qualifier dates are announced closer to the event.

One thing to check: pcdc-sc.com says **SECCDC is the collegiate qualifier pathway for PCDC** — worth confirming with the PCDC organizers how CofC registers, since the February qualifier may gate April participation.

---

## The mix (28 meetings)

| Track | Count | Where it shows up |
|---|---|---|
| Competition prep / range ops | 13 | hardening sprint, services lab, IR drill, flex-week prep/debrief, PCDC kickoff, mock CCDC ×2, post-mortem/lanes, final prep, both debriefs |
| Cyber topics | 5 | web app sec, monitoring/EDR, AD deep-dive, forensics, OSINT |
| CS/programming | 5 | Python I, Git/scripting, Python tool build, tool demo, shell automation |
| Kickoff / social / wrap | 5 | kickoff + range tour, AAAB ×2, guest speaker, end-of-year wrap, farewell |

The range shows up in ~16 of 28 sessions: every lab, both AAAB nights, both mock CCDCs, and the farewell free-play.

---

## January — Reboot, foundations, SECCDC ramp-up

| # | Date | Type | Meeting | Notes |
|---|------|------|---------|-------|
| 1 | Tue Jan 12 | Kickoff | Welcome Back: Spring Kickoff & Range Tour | Roadmap for the semester (SECCDC Feb, PCDC Apr); competition signup and team roles; tour of the improved range. |
| 2 | Thu Jan 14 | Range | Ask Anything, Break Anything | The fall format returns: one person drives on the projector while the room calls the shots. Start from a foothold and an IP range, map the range live with nmap, vote on the most interesting target. |
| 3 | Tue Jan 19 | Prog | Python for Security I | Scripting basics with security exercises: log parsing, port checks, automating the boring parts. |
| 4 | Thu Jan 21 | Comp | SECCDC Qualifier 101 | Format, scoring, and the blue-team packet SECCDC sends pre-event; recap of fall's mid-semester sim; roster and captains. |
| 5 | Tue Jan 26 | Prog | Git & Defender Scripting | Version control and collaborative workflow; automated config checks across range hosts (extends fall week 23). |
| 6 | Thu Jan 28 | Range | Hardening Sprint | Timed hardening of range hosts — accounts, services, permissions — scored CCDC-style. |

## February — SECCDC prep → qualifier → topics

| # | Date | Type | Meeting | Notes |
|---|------|------|---------|-------|
| 7 | Tue Feb 2 | Range | Core Services Lab: DNS, Web & Mail | Stand up and lock down the services CCDC teams defend most; timed. |
| 8 | Thu Feb 4 | Comp | Incident Response Drill | Detect → contain → recover from a simulated intrusion on the range, working helpdesk tickets under time pressure. |
| 9 | Tue Feb 9 | Flex | SECCDC Debrief & Lessons Learned | See flex-week note below. |
| 10 | Thu Feb 11 | Flex | Open Range Session | See flex-week note below. |
| 11 | Tue Feb 16 | Topic | Web Application Security Lab | Attack and defend a web/DB stack on the range (extends fall weeks 18–19). |
| 12 | Thu Feb 18 | Topic | Monitoring & Detection on the Range | SIEM/EDR in practice; spotting intrusions live (extends fall week 13). |
| 13 | Tue Feb 23 | Prog | Python Security Tool Build | Team project kickoff: a small tool for the club (log analyzer, port scanner, or hardening checker); async between meetings, demoed Mar 23. |
| 14 | Thu Feb 25 | Prog | Shell Automation for Defenders | Bash/PowerShell checks and log collection. Kept light — Express I finals Feb 25–26. |

**Flex week (Feb 9 & 11).** The qualifier date is TBA. If it lands **Feb 6–7** (the pattern CofC followed in 2026), Feb 9 is the debrief and Feb 11 is an open range session. If it lands **Feb 13–14**, both sessions become final prep: Feb 9 = mini mock scenario, Feb 11 = final prep + logistics. `schedule.yaml` carries the Feb 6–7 assumption with notes covering both cases — flipping it is a two-line edit.

**No meetings Feb 27 – Mar 7 (Spring break).**

## March — Topics, range series, PCDC ramp-up

| # | Date | Type | Meeting | Notes |
|---|------|------|---------|-------|
| 15 | Tue Mar 9 | Comp | PCDC Prep Kickoff | Roster, goals, SECCDC lessons; rebuild the range baseline and January's automation scripts. |
| 16 | Thu Mar 11 | Range | Ask Anything, Break Anything II | New scenarios on the range. |
| 17 | Tue Mar 16 | Topic | Active Directory Security Deep-Dive | Attack paths, GPO auditing, tiered admin model (extends fall week 16). |
| 18 | Thu Mar 18 | Topic | Forensics Lab | Triaging a compromised range host: logs, memory, timeline. |
| 19 | Tue Mar 23 | Prog | Security Tool Demo & Retro | Demo the Feb 23 project builds; retro on what worked. |
| 20 | Thu Mar 25 | Topic | OSINT & Threat Intel Fundamentals | Low barrier, no experience needed. |
| 21 | Tue Mar 30 | Comp | Mock CCDC I: Setup Phase | Full practice run on the range: harden, configure, document under time pressure. |

**If the team advances to the SECCDC regional (Mar 12–14):** week 15 becomes final prep instead of PCDC kickoff, Mar 12–14 is travel/competition, and the Mar 16–25 block shifts back a week. The mock CCDC stays Mar 30 / Apr 1, so PCDC prep still lands fine.

## April — Mock → PCDC → wrap

| # | Date | Type | Meeting | Notes |
|---|------|------|---------|-------|
| 22 | Thu Apr 1 | Comp | Mock CCDC II: Defense Phase | Defend, respond to tickets, hunt intrusions; alumni reviewers (like fall's sim). |
| 23 | Tue Apr 6 | Comp | Mock Post-Mortem & Lane Sessions | Review mock results; lanes: hardening / forensics / red team. |
| 24 | Thu Apr 8 | Comp | Final Prep & PCDC Logistics | Travel to Trident Tech (North Charleston), schedule, checklist. Kept light — Express II ends Apr 21. |
| — | Apr 10–12 | — | **PCDC weekend** | Colleges compete **Sun Apr 11**; Collegiate HackWarz Sat Apr 10 for anyone doing both. |
| 25 | Tue Apr 13 | Comp | PCDC Debrief | What worked, what didn't, lessons for next season. |
| 26 | Thu Apr 15 | Social | Guest Speaker & Club Social | Industry/alumni speaker (continues the fall tradition); casual social after. |
| 27 | Tue Apr 20 | Wrap | End-of-Year Wrap | Retrospective, officer handoff, fall 2027 plans. No awards ceremony. |
| 28 | Thu Apr 22 | Wrap | Farewell Social & Range Free-Play | Last meeting: social, snacks, open range time. Classes end Mon Apr 26. |

---

## Open items

- [ ] **SECCDC qualifier date** — when announced, check the flex week; flip weeks 9–10 in `data/schedule.yaml` if it lands Feb 13–14 (comment in the YAML marks the spot).
- [ ] **Room** — Simons Center 281 assumed (same as fall); update `location` in `schedule.yaml` if it changes.
- [ ] **Slides** — add `slides:` entries to `schedule.yaml` as decks are built (fall pattern: `slides/NN-name.pptx` under `static/slides/`).
- [ ] **PCDC registration** — confirm with pcdc-sc.com how CofC registers, given SECCDC is listed as the collegiate qualifier pathway.
- [ ] **Optional:** the schedule page intro still says Tuesdays are general meetings and Thursdays are Cyber Defense Team meetings; the spring mix deliberately crosses that line, so the copy may want a tweak.

## Sources

- SECCDC 2027 regional (Mar 12–14) and NCCDC qualification: [seccdc.org](http://seccdc.org)
- PCDC 2027 (Apr 10–12, Trident Technical College), HackWarz, and qualifier note: [pcdc-sc.com](https://pcdc-sc.com); PCDC 2025/2026 dates from the same site's documents
- CofC academic calendar (semester dates, spring break, holidays): [charleston.edu/registrar/calendar](https://charleston.edu/registrar/calendar/)
- Fall 2026 schedule (continuity of topics, AAAB format, alumni sim): [cofcsecurity.github.io/schedule](https://cofcsecurity.github.io/schedule/) and `content/schedule/archive.md`