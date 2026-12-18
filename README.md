# BeakSquad Semester Final · Pick 2 of 4

<!-- hub:breadcrumb:start (generated from project.manifest.json; edit the manifest, not this block) -->
> **Cold start**
>
> - **Status:** active · **Last edit:** 2026-12-14 · **Manifest updated:** 2026-12-14
> - **Next 5-minute action:** Run buildOptionDQuiz20 or buildOptionDQuiz30 in the Quiz builder, then post that form as a Quiz assignment to all classes (Locked mode, topic FinalExamSemA) per teacher/classroom-posts.md section 5.
> - **Active AI owner:** Claude Code / school (coder) in FINALEXAM chat on 2026-12-18
> - **Doing (2/3):** Build Sub A+B Google Form and post Locked-mode quiz · Post Classroom materials, assignment, and announcement (Semester Final posted in one class)
> - **Links:** [Live site](https://clos2go.github.io/beaksquad-final-exam/) · [GitHub repo](https://github.com/clos2go/beaksquad-final-exam) · [Drive folder (school): My Drive/2026 Semester Final · Pick 2 of 4](https://drive.google.com/drive/my-drive) · [Starter .pka (Drive)](https://drive.google.com/file/d/1cj93ZH7z7dsW16tW7O7PNFfDGrlnyerX/view?usp=sharing) · [Quiz builder (Apps Script)](https://script.google.com/d/1G-Ywpkmr3Cy6ywHLUW-ONebhmNHx5p_ANU5FF19Fu4MoDUfPg9O8Zjvm/edit) · [Option D quiz key (private)](teacher/option-d-quiz.md) · [Option D 20-question key (private)](teacher/option-d-quiz-20.md) · [Option D 30-question key (private)](teacher/option-d-quiz-30.md) · [Classroom copy (private)](teacher/classroom-posts.md) · [Teacher guide + keys (private)](teacher/teacher-guide.md) · [Q2 Mission Hub](https://clos2go.github.io/beaksquad-q2-hub/) · [BeakHub](https://clos2go.github.io/beaksquad-hub/) · [README](README.md)
<!-- hub:breadcrumb:end -->

Student dashboard for the semester final. Students pick any two of four options, find every download, and turn in both on one Google Classroom assignment.

**Live site:** https://clos2go.github.io/beaksquad-final-exam/

| Option | Page |
|---|---|
| A · CyberPatriot Training Round 2 image (one never worked on) + VM skills check | `cyberpatriot.html` |
| B · Packet Tracer 1.4.2 Add IoT Devices | `packet-tracer-iot.html` |
| C · HTML/CSS web page (Levels 1–3) | `index.html#web` |
| D · Sub A + Sub B open-note test (14 questions, downloads a .txt) | `index.html#open-note` |

Picks and checklists save in the student's browser (`localStorage`); test drafts last while the tab is open (`sessionStorage`). Nothing is sent anywhere.

## Files

| File | Purpose |
|---|---|
| `index.html` | Main page: picker, options C and D, downloads, turn-in. Settings block at the bottom. |
| `cyberpatriot.html` | Option A steps and 5-question VM skills check. |
| `packet-tracer-iot.html` | Option B step-by-step guide. |
| `tools/check-site.cjs` | `node tools/check-site.cjs` checks links, anchors, and duplicate ids. |
| `teacher/` | **Private, git-ignored.** Teacher guide with answer keys and Google Classroom copy. |

## Updating

1. Edit the HTML (fill in the `settings` block at the bottom of each page for deadline and Classroom links).
2. `node tools/check-site.cjs`
3. Commit and push to `main`; GitHub Pages updates in about a minute.
