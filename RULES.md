# RULES.md — standing rules for the CEAB/ABET open-enrollment course database

DRAFT for human review (item 12, drafted Dec 12, 2026). Nothing in the data or the Page changed to write this sheet. Every pass reads this file first.
Source tags: "iN" = item N of PENDING_INSTRUCTIONS.md (current list) or of the archive PENDING_INSTRUCTIONS_archive_2026-12-12.md ("a-iN"); "tNNNu" = user message id; "mem" = memory note; "hdr" = header of PENDING_INSTRUCTIONS.md.
"(from notes, unverified)" = given in the parent's notes but not found in any file, memory or transcript I could read.
One-off decisions about a single course or exam are not rules; they are in DECISIONS.md (same folder).

## 0. Goals and objectives (user, Dec 12, 2026, t418u) - every rule serves these; check judgement calls against them

1. Customers.
   - Primary: engineering-related science and engineering technology graduates plugging gaps with online/distance courses to reach the 90-of-120 credit-hour threshold in the Engineers & Geoscientists Manitoba Admission Manual. The goal is to get them approved to write the maximum number of technical examinations (9).
   - Secondary: other applicants to Canadian professional engineering regulators.
   - Tertiary: anyone, globally, looking for online/distance engineering courses to fill gaps in their education for degrees, professional registration, or continuing education.
2. List only courses from accredited programs (CEAB, ABET-EAC or Washington Accord) that give a real transcript entry.
3. Rate each course honestly against the exam syllabus. The objective is not to be feature complete; it is to identify what a reasonable academic examiner is likely to accept as "close enough" to the technical examination syllabus to waive a technical examination. A balance is required. We give the applicant our best advice so they can make their own decision on which courses best plug their gaps at the lowest cost in effort, time and money.
4. Keep it useful rather than exhaustive: low noise, and no more than 4 courses to fill an exam.
5. Existing schools only until further notice. Retain the long-tail list for future consideration.
6. Use official school sources word for word, so anyone can check them.
7. Keep it easy to maintain: one rules sheet, consistent codes, and a record of every change.

## 1. Process and approval
1.1 Every request is written as an item in PENDING_INSTRUCTIONS.md and the wording is read back to the user. (hdr 1–2)
1.2 Nothing runs until the user says exactly "Go Bot!"; a bare "yes" approves the wording only. (hdr 3; Dec 8 mem; "bare yes" wording from notes, unverified)
1.3 Since Dec 12, 2026 01:21 UTC this covers all database and Page changes too, not only classification lists. (mem, Dec 11–12)
1.4 Unclear request: ask; do not guess. After a misread, ask what the user means rather than guessing again. (hdr 3; mem Dec 11)
1.5 Do no unrequested work. Don't over-read asides (e.g. "that's good for now" did not mean stop or start the long tail). (hdr 3; mem Dec 11)
1.6 No review lists: make reclassification, remap and candidate decisions myself with strict matching and report what changed. (mem Dec 8–9; archive header)
1.7 Exception: files the user explicitly asked to review (chunk lists, this sheet) are produced for review. (a-i33, i12)

## 2. Usage and budget
2.1 Plan is Super; the daily cap is an equal share of the weekly allowance (set Dec 11, 2026), shared with the user's other apps, carry-over from previous days is available to use without restriction. Overrides are 1x only. (user revision Dec 13, 2026, t424u)
2.1a Daily use: monitor usage and use what is available for that day plus any carry-over from previous days. Read as: by day N since the weekly reset, total usage (all apps) may reach N/7 of the weekly allowance; "the cap" in 2.2 and 2.3 means that day's available amount. (user, Dec 13, 2026, t425u)
2.2 Work in sections of about 10% (about one-fifth of the cap): check usage before, state an estimate from measured cost, check again after, report actual use. (mem; hdr 4)
2.3 At or above the cap: start nothing new, stop running work, tell the user. (mem Dec 11)
2.4 Never use on-demand credits without the user's explicit OK. (mem; hdr 4)
2.5 At most one background worker at a time; no nightly schedule. (mem; hdr 4)
2.6 Keep small jobs small: stated budgets (e.g. 2–3% for this sheet) are targets to stay under. (item 12 brief)

## 3. Crawling and school order
3.1 Plain requests first: plain Python/curl for static pages; keyless Jina Reader or Firecrawl free only for JS/Cloudflare-heavy pages; hash pages and re-read only what changed. (a-i23)
3.2 About 10 requests per school for discovery (user revision Dec 13, 2026, t424u)
3.5 A school that refuses is skipped and reported (user revision Dec 13, 2026, t424u)
3.6 Schools whose geo-restrictions exclude Canada go to the end of the schools known to offer online courses; ask the user before starting that section. (mem Dec 9, Dec 11; a-i8)
3.7 Before adding a new uncrawled school, check whether it has geography-based enrollment restrictions. (mem Dec 9)
3.8 Steady state: update and trawl schools with known online courses at least twice every 3 months; trawl others 1–2 times a year. (mem Dec 11; a-i23)
3.9 No web requests in a job that does not need them (e.g. v92, item 12). (parent briefs)

## 4. What goes in the database (inclusion and data)
4.1 Individual courses, not programs, with a direct link to the course's own catalog entry (not a search page unless nothing better exists, and say why). (mem Dec 4, Dec 8)
4.2 Online or distance delivery must be stated explicitly in the school's own sources (user revision Dec 13, 2026, t424u)
4.3 Non-degree access, start dates and other unstated details are assumed open; exclude only on explicit evidence (discontinued, non-degree students barred). (mem Dec 5)
4.4 Permission-required courses, inactive courses that are explicitly described as online, and courses with an in-person lab stay, flagged. (mem Dec 5–6)
4.5 Only courses an engineering student could take for credit toward an engineering degree (required, approved elective, or official online equivalent); no service courses, technology-diploma or non-engineering-degree courses. (mem Dec 6)
4.6 High-school-level and intro science survey courses are removed with no approval list; university calculus, physics and chemistry that map to Prelim or Basic Studies stay. (mem Dec 8)
4.7 Accreditation: CEAB, ABET-EAC, plus "Other Washington Accord" (Engineers Ireland/Australia lists); Sydney/Dublin Accord and ABET-ETAC programs excluded. (user revision Dec 13, 2026, t424u)
4.8 Official course descriptions are copied verbatim; our notes are kept separate and never run on from the description. (mem Dec 8)
4.9 Every row has Level and Language. (mem Dec 10 level rule, language filter; "every row" wording from notes, unverified)
4.10 Dual-level courses (e.g. CSU 500-level) are labelled "Undergraduate / Graduate" and match both Level filters. (a-i18)
4.11 No row may have blank CEQB codes. (mem Dec 6)
4.12 Retention: an Inactive course with a live course page stays indefinitely; if the page vanishes it stays Inactive until 3 years after first found missing. Dates are backend only. (mem Dec 8–9)
4.13 Credit shown as "3hr/0.5unit/6 ECTS" (unit = hours/6; ECTS = hours x 2; quarter credit = 2/3 semester hour; Deakin credit point = 7.5 ECTS; OU credits / 2 = ECTS). (mem Dec 8)
4.14 Geo restrictions are a structured field per row (geo_restriction, open_to_countries); the pop-up shows a short note. (a-i8)
4.16 Geomatics: include official online geomatics courses for CBEPS diploma graduates, with the CBEPS cross-reference as a topic checklist only. (mem Dec 6)
4.17 The "Covers:" text in database.csv ceqb_coverage is slated for removal (needs its own approved list item). Do not remove it before then. Dec 12 (t412u).

## 5. Page display (data-driven behaviour already approved)
5.1 No APEGA course-equivalent info and no techexam.ca references on the Page; keep Page text simple, no methodology or evidence notes. (mem Dec 8)
5.2 The one exception: the CEQB exam pop-up header links to the techexam.ca syllabus PDF where one exists (none for Engineering). (user revision Dec 13, 2026, t424u)
5.3 Table has two columns, headers "CEQB Technical Exam" and "Matching Online Course". (mem Dec 10)
5.4 Only the exam code selected is shown in the table; aka codes appear only in the pop-up. (user revision Dec 13, 2026, t424u)
5.5 Table partial label: paired partial = "Partial – Take X for full coverage" (French "Partiel – Suivre X pour une couverture complète"); unpaired = plain "Partial". Pop-up partial remark names only what is Missing. (mem Dec 9–10)
5.6 Category labels: "<Discipline> – Other Topics", "Complementary Studies – Other Topics", "Preliminary – General", "<Discipline> – Introduction"; Capstone ("Projet de synthèse") is its own category with coverage n/a. (mem Dec 8–9)
5.7 Pop-up links: "Course page", "Online offering", "How to enroll"; identical URLs are merged. (mem Dec 10)
5.8 French courses show their pop-up in French; language is chosen by checkboxes, not a dropdown. (mem Dec 6, Dec 11)
5.9 Filter order and the "Your Country" filter are as last approved by the user (Dec 9–12); one Reset only, at the bottom of the filters. (mem Dec 9–12)
5.10 PEO's swap of 22-Mec-A6 and 22-Mec-B6 is noted in those pop-ups. (a-i18)

## 6. Page edits and publish workflow
6.1 Fix only the exact problem the user reports. (mem Dec 11)
6.2 Ask before changing any control's type, layout or design, or adding UI (the French-filter dropdown incident, Dec 11). (mem Dec 11)
6.3 Data-only jobs change data and map lines only; UI lines must stay identical to the previous version. (v89–v92 briefs)
6.4 Publish steps: back up to vNN_pre (source, database.csv, PENDING_INSTRUCTIONS.md); ReadCanvas and confirm the live Page equals the last version; write the new source; WriteCanvas; ReadCanvas again and confirm a byte-identical read-back. (v89–v92 briefs; from notes)
6.5 Then write refs/README_vNN.md and refs/remap_changes_vNN.csv, update database.csv ceqb_coverage to match the Page, and mark the item "DONE (vNN)". (v89–v92 briefs)
6.6 Report per item: changes, counts, examples, Full/Partial totals before and after, judgement calls, read-back confirmation. (v92 brief)
6.7 Totals are counted from database.csv, segments of the form "CODE: full|partial" (regex on ceqb_coverage). (v89–v92)

## 7. Mapping courses to exams
7.1 Map by course content against all disciplines' syllabi, not by department prefix. (mem Dec 6–7, Dec 9)
7.2 Use the user's discipline-family model to know which exams to check (Manufacturing = Industrial + Mechanical; Environmental with Civil + Chemical; Mechatronics = Mechanical + Electrical; and so on, Dec 8). (mem Dec 8)
7.3 Use program prerequisite chains (user revision Dec 13, 2026, t424u)
7.4 Remap clear mis-buckets from Prelim/BS/Complementary and from "Other Topics" directly, strictly, without a review list (user revision Dec 13, 2026, t424u)
7.5 Ladders: 04-BS-6 -> 16-Civ-A1 -> 16-Civ-B1; 04-BS-6 -> 22-Mec-A7 -> 22-Mec-B9; 22-Mec-A4 -> 22-Mec-B1; 04-BS-7 -> 22-Mec-A6/B6; the geotechnical map is in refs/geotech_progression.csv. (a-i16, i26, i30)
7.6 Calibration for scale: a typical program is about 48 courses for about 24 exams; "and" in an exam title usually means about two courses. (mem Dec 6)
7.7 APEGA UofC/UofA equivalents and CEQB annotated syllabi are internal calibration only, never shown. (mem Dec 6; a-i26)
7.8 Basic Studies uses the 2004 codes (04-BS-1..16) (user revision Dec 13, 2026, t424u)
7.9 Building uses the 2024 codes (24-Bld) (user revision Dec 13, 2026, t424u)
7.10 Complementary Studies: 23-CS is the code (user revision Dec 13, 2026, t424u)
7.11 20-Prelim-2: element (a) structured programming may be implicit; element (b) numerical-analysis applications must be evident; both = Full, one = Partial. (mem Dec 8)
7.12 A course may map to exams in several disciplines, including exams that are not aka but cover substantially the same material (a Missing list is per exam). Dec 12 (t412u).
7.13 Fit test (80/20 rule of thumb, fuzzy edges, not a hard cut-off): a course that covers only a small share of an exam's syllabus is still a good fit if that share is most of the course (e.g. ~20% of the syllabus making up ~80% of the course) - keep it. If the matched share is only a small part of the course too (e.g. ~20% of the syllabus in ~20% of the course), it is a bad fit - exclude it. Applies to existing mappings as well as new ones. Some noise is acceptable. Dec 12 (t412u, t413u). Method (Dec 12, t416u): measure both sides with chunks. Exam side = share of the exam's chunks the course covers. Course side = split the course description into its topic chunks the same way and count the share that land on the exam's chunks. Example: 2 of 8 exam chunks using 5 of 6 course topics = keep; 2 of 8 exam chunks using 1 of 6 course topics = noise. If the description is too thin to tell, keep the course.
7.14 Sets are limited to 4 courses per exam; a set needing 5 or more small-share courses is noise and is not shown. Dec 12 (t413u; replaces the 3-course limit from t412u).

## 8. Chunking
8.1 A chunk is a distinct topic area a regulator would expect covered; each exam gets as many chunks as its syllabus warrants to maximum of 8 (user revision Dec 13, 2026, t424u)
8.2 Sentences, paragraphs, semicolons and run-on lists are a clue to where chunks might split but do not necessarily define a split. (user revision Dec 13, 2026, t424u)
8.3 Aka (same-exam) codes reuse the target exam's chunks and are not re-chunked. (user revision Dec 13, 2026, t424u)
8.4 04-BS-16 = 21-Soft-A8 = 25-Comp-B14 is one exam using BS-16's 3 chunks. (i9)
8.5 Chunks the user approved or wrote stay as they are (all Prelim, Basic Studies, Complementary; Civ-A1 by sentence; Civ-A2 four; Civ-B11 seven; Mec-A7 eight); don't redo exams the user said were fine. (a-i34, i35)
8.6 Each exam carries a confidence level; for low confidence, check annotated historical syllabi that show the chunks. (a-i34)
8.7 Chunk lists live in refs/exam_chunks.csv; ratings are re-audited when a chunk list is added or changed. (a-i33, i37)

## 9. Full vs Partial rating and the progression rule
9.1 Purpose: ratings identify courses or combinations a regulator would likely accept as close enough; Full = would likely be accepted; big gaps are not. (mem Dec 11)
9.2 Full = what a reasonable academic examiner would likely accept as close enough to waive the exam, judged like a prior learning assessment (fuzzy, human judgement). Tolerance scales with the chunk count: an exam with few chunks (e.g. 3) needs them all; an exam with many (e.g. 8) can have a couple of minor chunks slip if the core is clearly covered. It depends. Dec 12 (t420u); replaces the Dec 11 'every chunk at more than a weak introductory level' rule.
9.3 ABET is not CEAB, so ABET courses are not expected to be designed to meet CEQB syllabi; judge them by the concept progression in 9.12, which applies to every school. Dec 12 (t412u). (The Dec 7 rule, superseded, is in S4.)
9.4 Progression rule 1: if a school's accredited program carries a subject to a higher rung, its lower-rung courses together count as Full for the lower exams (evidence: published prerequisites, progression maps). Graduate courses are generally "Group B" topics or "other studies" unless specifically targeted at complementary topics or to cover discipline specific gaps in a graduate student's undergraduate education. (user revision Dec 13, 2026, t424u)
9.5 Rule 2: a course that clearly matches one rung is Full on its own. (a-i32)
9.6 Rule 3: where two or more courses share the rungs and the split is unclear, show them as a set (each exam Full when the set is taken together). (a-i32)
9.7 Rule 4: topics a course's scope implies are never listed as Missing (foundational steps, prerequisite pipeline, umbrella topics, synonyms; e.g. reactions and bending moments, influence lines for Civ-A1-track courses). (a-i26, i32; mem Dec 11)
9.8 Rule 5: Partial only for real gaps the school's program never reaches. (a-i32)
9.9 Never list as Missing anything the course's own description covers explicitly or by a broader phrase. (a-i20; mem Dec 11)
9.10 Judge every partial against the course's full official description, not only its Missing list or earlier notes. (a-i26; v91)
9.11 Ratings on alias codes are the same as on the target exam. (i9, v87)
9.12 Concept progression applies to every school, ABET included: understand how concepts build from the CEAB course-map training, the APEGA checklists and each program's prerequisite chains. Example: no one solves statically indeterminate structures without statics, free-body diagrams and bending-moment diagrams. Every prerequisite gives context for this interplay. Dec 12 (t412u).
9.13 Partial advice is valuable, but the applicant must be able to find a short list of best options: an exam showing many Partials and no Full course or set (pair, triple or quad) is maybe a sign the ratings are too strict. The applicant ultimately evaluates the fit based on our best advice but also their own review of the course descriptions vs. the examination syllabus. (user revision Dec 13, 2026, t424u)

## 10. Pairs and Missing lists
10.1 A pair that is Full together: each course is Partial with "Also take X for full coverage." same goes for larger sets of 3 or 4 courses. (user revision Dec 13, 2026, t424u)
10.1a Sets (pairs, triples, quads) use courses from one school only; no cross-school sets. Dec 13, 2026 (t440u).
10.2 A pair that is not Full together: each course is plain Partial with its own Missing list and no companion note. (i5, i6)
10.3 "Also take X for more of this exam" notes are never used; the user does not want them. (i6, t384u)
10.4 Never show a pair partner as Full only because of the companion (restored by v89). (a-i38)
10.5 Missing lists are topic-level, complete for the chunks missing (no truncation after the first few phrases), and name chunks or topics, not keywords. (a-i17, i20)
10.6 Missing lists are written for the exam they sit on; the DB "Covers:" text is stored but the Page and pop-up show Missing only. (mem Dec 10; DB format in v92 README)

## 11. Codes, akas and regulators
11.1 One code per exam; case duplicates (07-Wrse / 07-WRSE, 07-Str / 07-STR, 07-Tra / 07-TRA) are merged into the form used by the syllabus heading (upper case). (i10, i11)
11.2 The aka line shows only codes documented as the same exam (EGBC "/", techexam.ca "also known as", the user's annotated syllabi), stored in refs/code_equivalents.csv. (mem Dec 6–7)
11.3 Different exams a course also covers get their own line with a title, not an aka. (mem Dec 6)
11.4 No code may list itself or its other capitalisation as an aka. (i10, i11)
11.5 Aka codes show bare codes with no trailing titles. (a-i15)
11.6 Orphaned new-edition codes (24-Bld, 24-MMP, 25-Comp, 25-Nav) are linked to their prior-edition equivalents. (a-i19)
11.7 Regulators: all regulators except OIQ deliver exams together; small PEO / APEGA / national differences are noted in the EGBC schedule. (mem Dec 12)
11.8 07-WRSE exists only on PEO's site; 07-WRSE-A6 = PEO's 16-Civ-A3, shown as "16-CIV-A3 (PEO)"; it is a different exam from national 16-Civ-A3 (Elementary Environmental Engineering). Match only municipal-water courses to the PEO exam. (mem Dec 12)
11.9 PEO swaps 22-Mec-A6 (Advanced Fluid Mechanics) and 22-Mec-B6 (Fluid Machinery) relative to other regulators. (a-i18)
11.10 OIQ is out of scope; ignore it. Dec 12 (t412u).

## 12. Deferrals and do-not-raise
12.2 CDU, ECU and SCU (Australia) are deferred to the very end of the long tail. (a-i24)
12.3 Textbooks as a coverage rail: ask the user after the first post-live maintenance audit; fetch only for doubtful mappings. (a-i31)
12.4 Don't raise the Bradley, Clemson, Memorial and TRU geo issues. (mem Dec 11; Dec 12 (t412u))
12.5 UVic: don't raise Banner; the user will add UVic courses manually (Banner refused even via their own connection). (mem Dec 11; "don't raise" wording from notes, unverified; Dec 12 (t412u))
12.6 ATU and York University are off the list. (mem Dec 8, Dec 10)

## 13. Superseded or conflicting (which rule wins, and why)
S2 v52 (Dec 10) "off-syllabus -> full" upgrades: reversed. Wins: the chunk rule (9.2) and items 3–6 (v89–v92). 24 of the 31 still-Full ones were downgraded in v92.
S3 Dec 6 "a single required course = Full even if topics differ" (Toronto APS164H1) versus the Dec 11 chunk rule: chunk rule wins (9.2). Rule 9.4 (progression) is its successor and needs no whole missing chunk.
S4 Dec 7 "For ABET schools the course's own content must cover the syllabus; being the only relevant course in a program is not enough" / "CEAB program-first logic does not transfer to ABET": superseded by the Dec 12 (t412u) answer. Concept progression applies to ABET too (9.3, 9.12); ABET courses are still not assumed to be designed to CEQB syllabi.
S5 Item 27 (CE 373 full alone) -> superseded by item 32 (CE 372/373 as a set); and v80 narrower CE 372 rule -> superseded by item 32.
S6 Item 4 (v90) kept "for more of this exam" on EENG 4370/4371 -> removed by item 6 (v91); 10.3 wins.
S7 Item 38 (v89) restored Partial on pair-only Fulls; item 6 (v91) then split pairs into "full together" (keep note) and "not full" (plain Partial); 10.1–10.2 win.
S8 Dec 4 "no lower vs upper undergraduate level split" -> Dec 10 Level filter and dual-level labels; later wins.
S9 Dec 4/5 "no language label" -> Dec 6 English/French filter -> Dec 11 checkboxes, not a dropdown; latest wins.
S10 Dec 5 "inclusion: delivery stated explicitly, third-party lists count" -> Dec 6 correction: only the school's own sources count.
S11 Dec 8 "no country filter" -> Dec 10 "Your Country" filter -> Dec 11–12 wording and layout changes; latest wins.
S14 Dec 8 "no techexam.ca references on the Page" -> Dec 10 exception: syllabus PDF link in the exam pop-up header only.
S15 Dec 6/7 pop-up "Covers: ... Missing: ..." and "Partial 1 of 2" -> Dec 9–10: Missing only, "Partial – Take X for full coverage". The database.csv still stores "Covers:" text, now slated for removal by its own approved item (4.17).
S16 Basic Studies: 98-BS codes (used to v52–v91) -> 04-BS only (Dec 8, Dec 12). 98-BS codes removed in v92.
S17 Building: 07-Bld + 24-Bld -> 24-Bld only (a-i28).
S18 Case-duplicate codes (07-Wrse etc.) merged in v92; the lower-case forms no longer exist.
S20 Item 33's chunk lists "for the user to review" -> approved or corrected on Dec 12; the approved chunks stay (8.5).
S21 Retention: Dec 8 "stay listed indefinitely" refined the same day to "3 years after the page disappears" (4.12).
S23 Dec 6 "each course maps to one exam category (pick a lane)": superseded by Dec 12 (t412u). A course may map to exams in several disciplines, including non-aka exams covering substantially the same material (7.12).
S24 Dec 11 'Full only if every chunk is covered at more than a weak introductory level' -> replaced by 9.2 (Dec 12, t420u): examiner-acceptance judgement with tolerance scaled to chunk count. Wins because it matches goal 3.

## 14. Pointers
14.1 One-off decisions about single courses or exams are logged in DECISIONS.md. (this sheet)
14.2 Key files: PENDING_INSTRUCTIONS.md (+ archive), refs/README_vNN.md, refs/remap_changes_vNN.csv, refs/exam_chunks.csv, refs/exam_chunk_aliases.csv, refs/code_equivalents.csv, refs/exam_progressions.csv, refs/program_prerequisites.csv, refs/geotech_progression.csv.

## 15. Open follow-ups for the user (not rules until settled)
None open. F1 settled by 7.13 and F2 by 7.14 (Dec 12, t413u).

