# Demo Prompts — Copy & Paste Cheat Sheet

> Open this file on your phone or second screen. Copy-paste each prompt in order.
> Total runtime: ~8-10 minutes.

---

## BEFORE GOING ON STAGE

```bash
cd ~/Desktop/ClaudeCodePresentation/demo-app
git init && git add package.json server.js && git commit -m "Initial Express API with task endpoints"
git add utils.js && git commit -m "Add date formatting and slugify utilities"
npm install
```

Pre-warm MCP packages so npx doesn't download on stage:
```bash
npx -y @anthropic-ai/claude-code-mcp-server-fetch@latest --help 2>/dev/null
npx -y @playwright/mcp@latest --help 2>/dev/null
```

Make sure no CLAUDE.md exists:
```bash
rm -f CLAUDE.md .claude/CLAUDE.md
```

---

## DEMO 1 — CLAUDE.md (context)

Start Claude:
```bash
claude
```

### Prompt 1.1 — Show the blank slate
```
What testing framework does this project use and how should I run tests?
```
> Claude guesses or gives a generic answer. Tell audience: "It doesn't know. It's guessing."

### Prompt 1.2 — Generate CLAUDE.md
```
/init
```
> Claude scans the project and generates a CLAUDE.md. Tell audience: "One command. It just wrote its own onboarding doc."

### Prompt 1.3 — Add a custom rule
```
Add this to CLAUDE.md under a new "API Conventions" section: All JSON responses must include a "timestamp" field with the current ISO date. Error responses must use the format { error: string, timestamp: string }.
```
> Tell audience: "I write this once. Claude reads it every session, forever."

### Prompt 1.4 — Prove it works
```
Add a DELETE /tasks/:id endpoint that removes a task from the array. Return the deleted task on success and a 404 if not found.
```
> Watch for the `timestamp` field in the response — Claude adds it WITHOUT being asked.
> Tell audience: "I never mentioned timestamps. It read that from CLAUDE.md. That's the shift from tool to partner."

Exit Claude: type `/exit`

---

## DEMO 2 — Skill (expertise on demand)

Start Claude:
```bash
claude
```

### Prompt 2.1 — Create the skill
```
Create the file .claude/skills/changelog/SKILL.md with this content:

---
name: changelog
description: Generate a changelog from recent git commits
---

When asked to generate a changelog:

1. Read the git log for the last 10 commits
2. Group changes into: Added, Changed, Fixed
3. Format as markdown with today's date as header
4. Use past tense, plain language — no commit hashes
5. If a commit message is vague, read the diff to understand what changed
```
> Tell audience: "One file. That's all a Skill is — an instruction manual you hand to your partner."

### Prompt 2.2 — Trigger it
```
/changelog
```
> Claude reads git history, categorizes commits, outputs a clean changelog.
> Tell audience: "One slash command. Anyone who clones this repo gets it automatically."

### Prompt 2.3 — Save it (fast closer)
```
Save that to CHANGELOG.md
```

Exit Claude: type `/exit`

---

## DEMO 3 — MCP (connecting to external tools)

### Prompt 3.1 — Connect the fetch server
```bash
claude mcp add --transport stdio fetch -- npx -y @anthropic-ai/claude-code-mcp-server-fetch
```
> Tell audience: "One command. Claude can now reach the internet."

Start Claude:
```bash
claude
```

### Prompt 3.2 — Fetch live data
```
Fetch https://jsonplaceholder.typicode.com/todos and give me a quick summary: how many total, how many completed, how many pending?
```
> Claude makes a live HTTP request, parses JSON, gives the breakdown.
> Tell audience: "I didn't paste any data. Claude reached out and grabbed it itself."

### Prompt 3.3 — The wow moment (Playwright)

Exit Claude first: `/exit`

```bash
claude mcp add --transport stdio playwright -- npx -y @playwright/mcp
```

```bash
claude
```

```
Go to https://news.ycombinator.com, take a screenshot, and tell me the top 5 stories right now with their points.
```
> Claude opens a real browser, navigates, screenshots, and summarizes.
> Tell audience: "Claude just browsed a live website. Same protocol connects to GitHub, Slack, Notion, your database — 10,000+ servers."

---

## CLOSING LINE

> "In 10 minutes we gave Claude project context with one file, a new skill with one file, and connected it to the live web with one command. Context, skills, connections — that's the partner stack. Everything else builds on these three."
