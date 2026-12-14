# Instructions for AI tools

Any AI working in this folder (Claude, Gemini, ChatGPT/Codex, Antigravity, others) follows these rules.

## Project hub

`project.manifest.json` is the single source of truth for this project's status, links, Kanban, and AI handoff. The cold-start block at the top of `README.md` is generated from it; never edit that block by hand.

### When you start
1. Read `project.manifest.json`, especially `next_action`, `kanban.doing`, `handoff`, and the last `ai_trail` entry.
2. If the last `ai_trail` entry is a different tool or account, its context may be newer than yours. Tell the user before changing anything.
3. Offer to start on `next_action`.

### When the user wraps up, parks, or hands off
Update `project.manifest.json`:
- `kanban`: move finished items from `doing` to `done`. Keep `doing` at or under `kanban.wip_limit` (3 if not set). Keep `done` to the last ~10.
- `next_action`: one concrete step that takes about 5 minutes (a command, a file and what to change, or a click path).
- `status`: `active`, `parked` (paused, coming back), `blocked`, `done`, or `archived` (kept as reference or fallback, nothing planned).
- `ai_trail`: append one entry for this session:
  `{ "date": "YYYY-MM-DD", "tool": "<your tool>", "account": "<school|personal>", "role": "architect|workspace|coder|reviewer", "where": "<chat or session name>", "summary": "<one line>" }`
- `sets` (optional): if the next step needs a particular mix of links, add or update a set: `{ "name": "<task>", "open": ["<link label>", "vscode"] }`. Use existing link labels exactly. Replace stale sets instead of adding more.
- `handoff`: rewrite `goal`, `current_state`, `key_files`, `last_change`, `next_action` so a different AI could continue from it alone.
- `updated`: today's date.

Then, if you can run commands on this computer:

```bash
python3 /Users/bksqd01/.claude/skills/project-hub-organizer/scripts/hub.py check .
python3 /Users/bksqd01/.claude/skills/project-hub-organizer/scripts/hub.py breadcrumb .
python3 /Users/bksqd01/.claude/skills/project-hub-organizer/scripts/hub.py index
```

For a quick status change with no session to hand off: `python3 /Users/bksqd01/.claude/skills/project-hub-organizer/scripts/hub.py status . parked --next "..."`.

If you can't run commands (a web chat), give the user the updated manifest JSON and the handoff block to paste.

### Never put in the manifest
Passwords, tokens, API keys, client secrets, SSH/WireGuard keys, device access codes, or student names, IDs, or emails. Links to sheets are fine; their contents are not.

### Don't
- Move or rename folders in this project without checking hardcoded paths and deploy scripts first.
- Commit or deploy unless the user asks.

## This project

- `teacher/` is git-ignored and holds answer keys and Classroom copy. Never commit it, publish it, or link to it from a page.
- Pages are plain HTML with inline CSS/JS (no build step). Run `node tools/check-site.cjs` before committing.
- Release rule: commit locally, show the change, push only after the user says "Push it live" (pushing to `main` publishes the site).
