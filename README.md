# 🤖 Getting Started with AI-Assisted Coding: Developer's Guide

> *A comprehensive reference covering GitHub Copilot, Claude Code, Gemini CLI, CodeRabbit & OpenClaw — from fundamentals to advanced multi-tool workflows.*

> **📌 How to read this guide:** Look for `> 💡 NOTE` callouts throughout — these highlight the most important practical insights from the tutorial that are easy to miss.

[![GitHub Copilot](https://img.shields.io/badge/GitHub-Copilot-181717?logo=github&logoColor=white)](https://github.com/features/copilot)
[![Claude Code](https://img.shields.io/badge/Anthropic-Claude_Code-D97757?logo=anthropic&logoColor=white)](https://docs.anthropic.com/en/docs/claude-code)
[![Gemini CLI](https://img.shields.io/badge/Google-Gemini_CLI-4285F4?logo=google&logoColor=white)](https://github.com/google-gemini/gemini-cli)
[![CodeRabbit](https://img.shields.io/badge/CodeRabbit-AI_Reviews-FF6B35)](https://coderabbit.ai)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-Local_AI-8B5CF6)](https://openclaw.ai)

---

## 📋 Table of Contents

1. [Core Concepts & Fundamentals](#-core-concepts--fundamentals)
2. [GitHub Copilot](#-github-copilot)
3. [CodeRabbit — AI Code Review](#-coderabbit--ai-code-review)
4. [Claude Code (CLI)](#-claude-code-cli)
5. [Gemini CLI](#-gemini-cli)
6. [OpenClaw — Local AI Orchestrator](#-openclaw--local-ai-orchestrator)
7. [MCP — Model Context Protocol](#-mcp--model-context-protocol)
8. [Multi-Tool Workflows](#-multi-tool-workflows)
9. [AI Code Quality & Security](#-ai-code-quality--security)
10. [Prompt Engineering](#-prompt-engineering)
11. [Quick Reference Card](#-quick-reference-card)

---

## 🧠 Core Concepts & Fundamentals

Before using any AI coding tool effectively, you need to understand how they work under the hood.

### Tokens

> Think of tokens as **word pieces** — the unit AI uses to read and process your text.

- A token might be a full word, part of a word, punctuation, or even a space
- `function` → 1 token | `functionalize` → multiple tokens
- **Why it matters:** AI services impose token limits. Free tiers cap daily/monthly usage. Longer prompts cost more.

### Context Windows

The **context window** is the AI's short-term memory — how much text it can "see" at once.

| Model | Context Window |
|-------|---------------|
| GPT-4 | ~128,000 tokens |
| Claude | Up to 200,000 tokens |
| Gemini | 1,000,000+ tokens |

> **Practical impact:** Larger context windows allow the AI to analyze your entire codebase at once. Smaller windows can only consider a few files at a time.

### Hallucinations ⚠️

A **hallucination** is when the AI confidently suggests something **completely wrong** — a function that doesn't exist, a deprecated library, an invented API method.

The AI isn't lying — it's predicting the next likely token based on training data. Sometimes it's spot-on. Sometimes it's fabricated.

**Always:**
- ✅ Verify AI suggestions before using them
- ✅ Test generated code
- ✅ Check that referenced functions/APIs actually exist
- ✅ Read the documentation for unfamiliar suggestions

### Prompts

A **prompt** is your instruction to the AI. It can be:
- A comment in your code
- A chat message
- A detailed multi-paragraph description

> **Golden rule:** Vague prompts → vague results. Specific, detailed prompts → useful, precise code.

---

### When to Use AI vs. Code Yourself

| ✅ Use AI For | ❌ Code Yourself For |
|---|---|
| Boilerplate (getters, setters, CRUD) | System architecture design |
| Learning new frameworks/syntax | Security-critical decisions |
| Writing tests and documentation | Complex business logic |
| Refactoring repetitive patterns | Learning a concept for the first time |
| Getting unstuck on syntax errors | Performance-critical optimizations |

> 💡 **NOTE — The Junior Developer Mental Model:**  
> AI is a very fast, very knowledgeable **junior developer**. It can write code quickly, but *you* review it, guide the architecture, and make important decisions.  
> AI is great at the **how** (how to implement, how to write syntax, how to structure a function).  
> You decide the **what** and **why** — what you're building and why you're building it that way.

---

## 🐙 GitHub Copilot

**[→ Install from VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)**  
**[→ GitHub Copilot Documentation](https://docs.github.com/en/copilot)**

### Setup

1. Open VS Code Extensions (`Ctrl+Shift+X`)
2. Search **"GitHub Copilot"** → install **GitHub Copilot Chat** (the all-in-one extension)
3. Sign in via the account icon → **Sign in with GitHub**
4. Confirm the Copilot icon appears in the status bar

> ⚠️ There's an older deprecated extension floating around — make sure you install **GitHub Copilot Chat**, not the legacy one.

### Pricing

| Plan | Who | What You Get |
|------|-----|-------------|
| **Free** | Everyone | 2,000 completions/month, 50 chat/agent requests |
| **Pro (Free)** | Students, teachers, OSS maintainers | Unlimited completions, premium models (GPT-5, Claude 4) |
| **Pro (Paid)** | Individuals | Unlimited, all premium models |

**[→ Check if you qualify for free Pro](https://education.github.com/pack)**

---

### Ghost Text Completions

Type a comment — Copilot autocompletes the code:

```javascript
// function to calculate the area of a circle
// → Copilot suggests the full implementation
```

**Key shortcuts:**
- `Tab` — Accept entire suggestion
- `Enter` — Accept one line
- `Alt/Option + →` — Accept one word at a time
- `Alt/Option + [` / `]` — Cycle through alternative suggestions (up to 3)

---

### The Neighboring Tabs Trick 💡

Copilot doesn't just look at your current file — it scans **all open tabs** in VS Code.

**Example:** If you have `users.css` and `users.test.js` open:
- Copilot reads your CSS class names and suggests them in your component
- Copilot reads your test IDs and suggests the exact matching attributes

> Without open tabs: Copilot suggests generic names like `container` or `userBox`  
> With tabs open: Copilot knows exactly what you need

**Best practice:** Before working on a file, open the related files (CSS, tests, interfaces) as tabs.

---

### Chat Modes

Open Copilot Chat with `Ctrl+Alt+I` (Win) / `Cmd+Alt+I` (Mac)

> 💡 **NOTE — Model Selection:** Inside the chat window there's a **dropdown to switch between LLMs** — you're not locked into one model. You can pick different models (GPT-4, Claude, etc.) per request depending on what you need.

| Mode | Best For | What It Does |
|------|---------|-------------|
| **Ask** | Learning, questions, explanations | Answers without touching your code |
| **Edit** | Targeted refactoring | Shows a diff — red (old) / green (new) — in your file |
| **Agent** | Full feature implementation | Plans + executes multi-step tasks across your entire repo |
| **Plan** | Architecture planning | Creates a plan before execution |

#### Ask Mode Example
```
What does the reduce method do in JavaScript and how does it compare to a for loop?
```
→ Returns tutorial-style response, **never modifies your code**.

You can also right-click code → **Explain** to get an explanation inline.

#### Edit Mode Example
```
Refactor this to async/await and add a 5-second timeout
```
→ Applies changes as a diff directly to your file. Review each change: **Keep** or **Undo**.

#### Agent Mode Example
```
Create a full REST API with Express, JWT authentication, and save users to a local SQLite database
```
→ Copilot:
1. Creates a plan
2. Creates new files
3. Installs npm packages in your terminal
4. Writes middleware
5. Runs a test build to check for syntax errors

> ⚠️ Agent mode will ask permission before editing sensitive files like `package.json`. You can enable **Auto Approve** to skip confirmations — but use this with caution. The instructor notes: *"This is more risky"* — only enable it when you trust the task scope.

> 💡 **NOTE — Agent mode isn't magic:** Always look at the plan it generates before letting it run. Make sure it doesn't go too wild on your codebase. Review all files it creates.

---

### Repository Customization (`.github/copilot-instructions.md`)

Train Copilot on your project's rules so you never have to repeat them:

```markdown
# Project Instructions

- Always use TypeScript with strict mode
- Use functional React components with hooks
- Use Zod for input validation
- JWT secrets must come from environment variables
- Prefer PostgreSQL over SQLite
- All API endpoints must have rate limiting
```

**Auto-generate this file:**
```
/init
```
Run `/init` in Copilot chat → Copilot scans your project and generates a customized instructions file.

---

### Participants & Slash Commands

**Participants** (scope your questions):

| Participant | Use For |
|-------------|---------|
| `@workspace` | Questions about the entire project |
| `@terminal` | How to do things in the command line |
| `@vscode` | VS Code-specific tasks (e.g., set up Node debugging) |
| `@github` | Search PRs and issues directly from VS Code |

```
@workspace where is the database connection defined?
@terminal how do I prune my Docker images?
@vscode set up debugging for Node.js
```

**Slash Commands:**

| Command | Action |
|---------|--------|
| `/doc` | Generate documentation |
| `/explain` | Explain selected code |
| `/fix` | Fix errors in the selection |
| `/test` | Generate unit tests |
| `/new` | Create a new project structure |
| `/init` | Generate/update workspace instructions |

---

## 🐇 CodeRabbit — AI Code Review

**[→ Website: coderabbit.ai](https://coderabbit.ai)**  
**[→ Documentation](https://docs.coderabbit.ai)**

### What Is CodeRabbit?

CodeRabbit is an AI-powered code review platform that automatically reviews every pull request. It integrates with:

- ✅ GitHub
- ✅ GitLab
- ✅ Bitbucket
- ✅ Azure DevOps

### The PR Review Workflow

```
1. You push → open a Pull Request
2. CodeRabbit automatically starts a review
3. Within minutes you get:
   - PR summary (what changed and why)
   - Issues with severity levels
   - Specific improvement suggestions
   - Security vulnerability alerts
4. Chat with CodeRabbit directly in PR comments
5. Push new commits → CodeRabbit does incremental reviews
6. Merge when ready
```

> 💡 **NOTE — Incremental Reviews:** Every time you push new commits to an existing PR, CodeRabbit does an **incremental review** — it only reviews what changed, not the whole thing again. This keeps the feedback loop tight while the code is still fresh in your mind.

### Severity Levels

| Level | Description |
|-------|-------------|
| 🔴 **Critical** | Severe issues — security breaches, failures |
| 🟠 **Major** | Significant problems (e.g., hard-coded passwords, unvalidated inputs) |
| 🟡 **Minor** | Low-risk improvements |
| ⚪ **Nitpick** | Style/trivial quality improvements |

---

### Setup

1. Go to [coderabbit.ai](https://coderabbit.ai) → **Get Free Trial**
2. **Authorize with GitHub**
3. Install for specific repos or all repos
4. Done — CodeRabbit now watches for PRs

---

### Real Example: Security Issues CodeRabbit Caught

Given this intentionally flawed discount service:

```javascript
// ❌ Hard-coded admin credentials — CodeRabbit: MAJOR issue
const ADMIN_PASSWORD = "admin123";

// ❌ Client-supplied cart total — CodeRabbit: MAJOR issue
app.post('/checkout', (req, res) => {
  const total = req.body.total; // can be manipulated!
});

// ❌ Unauthenticated admin endpoints — CodeRabbit: CRITICAL issue
app.delete('/admin/discounts/:id', (req, res) => {
  // anyone can delete discount codes!
});
```

CodeRabbit caught all three and provided **committable suggestions** — one click to apply the fix.

> 💡 **NOTE — Committable Suggestions:** For many issues, CodeRabbit provides the exact fixed code. You can click **"Commit suggestion"** directly inside the PR comment to apply it — no need to open your editor. This is one of the fastest ways to fix AI-generated security issues.

---

### Chat With CodeRabbit in PR Comments

```
@coderabbit AI can you show me how to properly secure these admin endpoints using middleware?
```

CodeRabbit responds with a complete implementation, benefits, and alternatives.

**PR Commands:**

| Command | Action |
|---------|--------|
| `@coderabbit AI summary` | Regenerate PR summary |
| `@coderabbit AI review` | Request incremental review |
| `@coderabbit AI full review` | Complete new review |
| `@coderabbit AI resolve` | Mark comments as resolved |
| `@coderabbit AI generate docstrings` | Add documentation to functions |
| `@coderabbit AI generate sequence diagram` | Visualize code flow |
| `@coderabbit AI plan` | Help plan implementation |
| `@coderabbit AI pause` | Pause automatic reviews |
| `@coderabbit AI resume` | Resume automatic reviews |

---

### Pre-Merge Checks (Quality Gate)

> 💡 **NOTE:** This turns CodeRabbit from a helpful reviewer into an **actual quality gate** that can block bad PRs from merging.

Enable in CodeRabbit dashboard: **Configuration → Review → Pre-merge Checks**

- **Pro plan:** Runs automatically on every PR — no manual trigger needed
- **Free plan:** Trigger manually by commenting `@coderabbit AI review` on the PR

When a PR has a bad title, vague description, or code issues — pre-merge checks surface all of it with an auto-generated summary to replace the bad description, plus actionable fixes and an AI-agent-ready prompt.

---

### Multi-Repo Analysis (Microservices Teams)

> 💡 **NOTE:** This is a **game-changer for teams** with separate frontend and backend repos. When someone changes an API endpoint in the backend repo, CodeRabbit checks the frontend repo and flags: *"the frontend is consuming this endpoint and your change will break it."*

Configure in `.coderabbit.yaml`:

```yaml
linked_repos:
  - url: "https://github.com/yourorg/frontend-repo"
```

Or link via the CodeRabbit web interface. Findings from the linked repo appear right in the PR review. Available on the **Pro plan**.

---

Add to your repository root to customize behavior:

```yaml
reviews:
  profile: "assertive"          # "chill" (fewer nitpicks) | "assertive" (thorough)
  request_changes_workflow: false
  high_level_summary: true
  auto_review:
    enabled: true
    drafts: false               # Don't review draft PRs
  chat:
    auto_reply: true

# Pre-merge checks block bad PRs from merging
pre_merge_checks:
  enabled: true

# Link related repos (e.g., frontend + backend)
linked_repos:
  - url: "https://github.com/yourorg/frontend-repo"
```

> **Profile recommendation:**
> - Production repos → `assertive`
> - Personal projects / learning → `chill`

---

### CodeRabbit Plan (Pre-Coding Feature Planning)

Before writing any code, generate a detailed implementation plan from a GitHub Issue:

1. Create a GitHub Issue describing what you want to build
2. Comment: `@coderabbit AI plan`
3. CodeRabbit analyzes your codebase and returns:
   - Summary of the plan
   - Design choices with alternatives
   - Exact implementation steps
   - AI agent prompts (copy-paste ready)

> Works with GitHub Issues, GitLab, Jira, and Linear.  
> Enable **auto-plan**: Any issue with a `feature` label automatically gets a plan.

---

### CodeRabbit CLI

Review code locally **before you even commit**:

```bash
# Install
brew tap coderabbit-ai/tap
brew install coderabbit
# or: npm install -g @coderabbit/cli

# Authenticate
coderabbit auth login

# Interactive review of uncommitted changes
coderabbit

# Get prompt-only output (for passing to AI agents)
coderabbit --prompt-only
```

**Interactive review controls:**
- `A` — Apply suggestion
- `C` — Copy prompt to fix with AI
- `R` — Reject and commit as-is

---

### CodeRabbit + AI Agent Feedback Loop

```bash
# Tell your AI agent (e.g., Claude Code):
"Implement the discount code feature, 
 then run `coderabbit --prompt-only` 
 and fix any issues it finds."
```

This creates a **write → review → fix** loop where:
- One AI writes the code
- CodeRabbit quality-checks it
- The same AI fixes the issues

**CodeRabbit's benchmark:** Ranked #1 in the independent [Code Review Bench](https://martian.ai/code-review-bench) by Martian, tested across nearly 300,000 PRs, scoring highest F1 (catching real issues without false positives).

---

## 🟠 Claude Code (CLI)

**[→ Documentation](https://docs.anthropic.com/en/docs/claude-code)**  
**[→ Install Guide](https://docs.anthropic.com/en/docs/claude-code/getting-started)**

> **Best for:** Complex reasoning, deep analysis, architectural decisions

### Install & Start

```bash
npm install -g @anthropic-ai/claude-code

# Start interactive session
claude

# Resume a previous session (picks up where you left off)
claude --resume
```

> 💡 **NOTE — Session Resume:** Claude Code has no memory between sessions by default. Use `claude --resume` to continue a previous conversation with full context — useful for long-running tasks spread across multiple work sessions.

> **Note:** Requires a Claude Pro subscription or API credits. No free tier, but the capabilities justify the cost for professional use.

---

### Thinking Modes

Tell Claude how deeply to reason before responding:

| Command Prefix | Use When |
|---------------|----------|
| `think` | Quick analysis |
| `think hard` | Deep reasoning |
| `think harder` | Thorough analysis |
| `ultrathink` | Maximum depth — architecture, complex bugs |

```bash
# Example
ultrathink plan the architecture for a user dashboard with analytics
```

Claude spends more time reasoning through the problem before generating output.

---

### What Claude Code Can Do

```bash
# Analyze an entire codebase
analyze this codebase and suggest improvements

# Fix multiple issues at once
yes, please fix all five

# Install packages (with your permission)
# → Claude runs: npm install bcrypt

# Open a PR
commit these changes and open a pull request

# Run CodeRabbit inside Claude
run coderabbit --prompt-only and fix any issues it finds
```

Claude can **run bash commands**, install packages, run tests, and interact with your terminal — all from a single conversation.

---

### Project Context: `claude.md`

Create a `claude.md` in your project root so Claude understands your project:

```markdown
# Project: TechMart E-commerce API

## Tech Stack
- Node.js + Express
- PostgreSQL with Knex.js
- JWT authentication
- Jest for testing

## Coding Standards
- ESLint + Prettier enforced
- All endpoints must have rate limiting
- Use parameterized queries (never string concatenation)
- Secrets always from environment variables

## Project Structure
- /src/routes — Express route handlers
- /src/models — Database models
- /src/middleware — Auth, rate-limit, error handling
- /tests — Jest test suites
```

---

### MCP Integration for Claude Code

Extend Claude's capabilities with MCP servers. Create `~/.claude/mcp.json`:

```json
{
  "mcpServers": {
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    },
    "duckduckgo": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-duckduckgo-search"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": { "GITHUB_TOKEN": "your-token" }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": { "DATABASE_URL": "postgresql://..." }
    }
  }
}
```

Now Claude can browse websites, search the web, manage GitHub repos, and query your database.

---

## 💎 Gemini CLI

**[→ GitHub: google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)**  
**[→ Google AI Studio](https://aistudio.google.com)**

> **Best for:** Large context tasks, multimodal inputs, free high-volume usage

### Install & Start

```bash
npm install -g @google/gemini-cli

# Login
gemini auth login

# Start session
gemini
```

### Key Advantages

| Feature | Detail |
|---------|--------|
| **Context Window** | 1,000,000+ tokens |
| **Free Tier** | 1,000 messages/day |
| **Multimodal** | Can read and act on images |
| **Auto-explore** | Reads and runs your project on startup |

> 💡 **NOTE — Gemini Auto-Explores Your Project:** When you start a Gemini session, it doesn't wait for commands — it **immediately starts exploring your codebase, runs the application, tests it, and logs in to demo accounts on its own**. By the time you're ready to type, it already understands how everything works. This is different from other CLI tools that wait passively.

---

### Multimodal Example

Take a photo of a UI sketch → Gemini turns it into code:

```
Here's a photo of my wireframe sketch. 
Turn this into a React component with Tailwind CSS.
[attach: wireframe-photo.jpg]
```

Or pass a screenshot and ask Gemini to modify SVG files based on it:

```
Find the product image from this screenshot and add two more keys to the keyboard.
[attach: keyboard-screenshot.png]
```

### `gemini.md` Context File

Like `claude.md`, create a `gemini.md` to give Gemini persistent project context:

```markdown
# Gemini Context

This is a React + TypeScript frontend application.
Components use Tailwind CSS.
State management uses Zustand.
API calls use React Query.
```

---

## 🦾 OpenClaw — Local AI Orchestrator

**[→ Website: openclaw.ai](https://openclaw.ai)**  
**[→ Documentation & Quick Start](https://openclaw.ai/docs)**

> **Best for:** Background automation, multi-tool orchestration, 24/7 proactive assistance

### What Makes OpenClaw Different

| Feature | Description |
|---------|-------------|
| **Always available** | Message it from WhatsApp, Telegram, Discord — any app you use |
| **Persistent memory** | Remembers context 24/7 — your projects, preferences, ongoing tasks |
| **Takes real actions** | Runs commands, opens browsers, manages files, sends emails, deploys code |
| **Runs locally** | On your laptop, Mac Mini, or a cloud VM — you control it |
| **Self-improving** | Can build new capabilities for itself when you describe them |

---

### OpenClaw Is Self-Improving

> 💡 **NOTE — This is what makes OpenClaw fundamentally different from traditional software:**  
> You can literally ask it to **build new capabilities for itself**.  
> Example: *"Create a skill that checks my hey.com inbox each morning and summarizes important emails."*  
> → It builds the integration, tests it, and starts using it automatically.  
> You don't wait for a developer to ship a feature. If you can describe it, OpenClaw can probably build it.

### What OpenClaw Can Do for Developers

```
# From your phone, while on a walk:
"Fix the failing tests and open a PR"
→ OpenClaw fixes the tests and opens the PR before you're back home

# Regular automated tasks via cron jobs:
- Check sponsorship emails every morning
- Work on a SaaS project nightly
- Generate a morning calendar briefing
- Write a YouTube script + slides weekly
- Auto-outreach to sponsors
```

### Connecting to Chat Apps

OpenClaw works across all major platforms:

- 📱 WhatsApp
- 🎮 Discord
- 💬 Telegram
- And more

You can send a command on Discord and tell it to reply on WhatsApp — cross-platform orchestration.

### Cron Job Examples

```
"Check my hey.com inbox every morning and summarize important emails"
"Work on my SaaS project every night at 11pm"
"Send me a morning briefing with today's calendar at 7am"
"Write one YouTube script with slides every Monday"
```

> **Note:** OpenClaw can access services without direct API support by using a **visual web browser** — it navigates websites the same way a human would, using visual cues.

### OpenClaw + Other Tools

```
# OpenClaw orchestrating everything:
"Monitor my PRs and ping me when CodeRabbit finds issues"
"Spawn a Claude Code session and fix the failing API endpoint"
"Commit the changes VS Code Copilot just wrote and push to GitHub"
```

OpenClaw becomes the **orchestration layer** for your entire AI workflow.

---

## 🔌 MCP — Model Context Protocol

MCP is a standard that lets AI tools connect to external services — think of it like **apps for your AI**.

> Without MCP: AI is limited to what you tell it.  
> With MCP: AI can search docs, query databases, test websites, manage GitHub.

### Common MCP Servers

| Server | Capability |
|--------|-----------|
| `@modelcontextprotocol/server-puppeteer` | Browser automation, test websites |
| `@modelcontextprotocol/server-duckduckgo-search` | Web search |
| `@modelcontextprotocol/server-github` | Repo management, PRs, issues |
| `@modelcontextprotocol/server-postgres` | Database queries |
| `@modelcontextprotocol/server-filesystem` | File operations |

### Adding MCP to Claude Code

```json
// ~/.claude/mcp.json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": { "BRAVE_API_KEY": "your-key" }
    }
  }
}
```

**[→ Full MCP Server Registry](https://github.com/modelcontextprotocol/servers)**

---

## 🔄 Multi-Tool Workflows

The most powerful approach is combining tools strategically. Each has its specialty:

### Tool Selection Guide

| Tool | Sweet Spot |
|------|-----------|
| **GitHub Copilot** | Real-time coding in VS Code, quick completions, learning new APIs |
| **CodeRabbit** | PR reviews, quality gates, security analysis, team consistency |
| **Claude Code** | Complex refactoring, architectural decisions, autonomous dev sessions |
| **Gemini CLI** | Large context tasks, multimodal, free high-volume usage |
| **OpenClaw** | Background automation, multi-tool orchestration, proactive assistance |

---

### Workflow 1: TDD with AI

```
1. Write tests with Claude Code:
   "ultrathink, write comprehensive tests for a payment service"

2. Generate implementation with Gemini (leveraging large context):
   "implement the payment service to pass all these tests"

3. Implement with Copilot Agent Mode:
   "implement the payment service to pass all these tests"

4. Review with CodeRabbit:
   → Automatically catches edge cases you missed

Result: Tests guide AI implementation → CodeRabbit quality-checks everything
```

### Workflow 2: Plan → Build → Review

```
1. PLAN  — Create a GitHub Issue → @coderabbit AI plan
           → Get architecture plan with AI agent prompts

2. BUILD — Paste the plan into Claude Code or Copilot Agent Mode
           → AI follows the plan, knowing which files to modify

3. REVIEW — CodeRabbit automatically reviews the PR
            → Chat with it to fix remaining issues

4. MERGE — Pre-merge checks confirm quality gate is passed
```

### Workflow 3: OpenClaw Orchestration

> 💡 **NOTE — The Two-AI Collaboration Pattern:** When you tell an AI agent to run CodeRabbit as part of its workflow, you get *two AIs collaborating* — one writes, one reviews. This is the most powerful automated quality loop available right now.

```
# One command from your phone:
"Implement the discount code feature, 
 then run coderabbit --prompt-only 
 and fix any issues it finds, 
 then open a PR"

→ OpenClaw spawns Claude Code
→ Claude Code implements the feature  
→ CodeRabbit reviews it
→ Claude Code fixes the issues
→ A PR is opened
→ You get notified on WhatsApp
```

### Workflow 4: Complete Dashboard Build

```bash
# 1. Plan with Claude Code
claude
> ultrathink plan the architecture for a user dashboard with analytics

# 2. Execute the plan
> execute the whole plan

# 3. Run locally to verify
> run the server locally

# 4. Review code in VS Code via Copilot
# "Look through the code and suggest improvements"

# 5. Open a PR
> commit these changes and open a pull request

# 6. Quality gate
> run coderabbit --prompt-only and fix any issues it finds
```

---

## 🛡️ AI Code Quality & Security

### Code Review Checklist

Before merging any AI-generated code:

- [ ] **It actually runs** — Does it execute without errors?
- [ ] **Logic makes sense** — Does it do what you intended?
- [ ] **Functions exist** — Are all referenced functions/APIs real?
- [ ] **Edge cases handled** — What happens with empty inputs, null values, large numbers?
- [ ] **Error handling present** — What happens when things fail?
- [ ] **Security review passed** — See security checklist below

---

### 🚨 The Vibe Coding Security Warning

> 💡 **NOTE — This was a major emphasis in the tutorial:**  
> *"There are so many stories of people who vibe-coded an app and it has horrible security."*  
>  
> When AI writes code quickly, it often skips security best practices — hardcoded secrets, no input validation, unauthenticated admin endpoints. These are easy to miss if you're just accepting suggestions without reading them.  
>  
> **Real consequence:** Many developers have vibe-coded API keys and secrets directly into code, pushed to GitHub, and had them compromised within minutes by automated scanners.  
> **AI doesn't understand your security context. Only you do.**

### 🚨 Security Checklist

Never accept AI code that has any of these:

```javascript
// ❌ Hard-coded passwords / API keys
const API_KEY = "sk-abc123...";
const DB_PASSWORD = "admin123";

// ❌ eval() with user input
eval(req.body.code);

// ❌ SQL via string concatenation (injection vulnerability)
const query = `SELECT * FROM users WHERE id = ${userId}`;

// ❌ Sensitive data in error messages
catch(err) { res.json({ error: err.message, stack: err.stack }); }

// ❌ Disabled security features
app.use(cors({ origin: '*', credentials: true }));
```

**Always verify:**

| Check | What to Look For |
|-------|----------------|
| Input validation | All user inputs sanitized before use |
| Authentication | Endpoints protected with proper auth middleware |
| Authorization | Users can only access their own data |
| Secrets | All sensitive values from environment variables |
| Dependencies | `npm audit` shows no critical vulnerabilities |
| Error handling | Errors don't expose stack traces or internals |

---

### The Safe vs. Unsafe Pattern

```javascript
// ❌ SQL Injection Vulnerability (what AI might generate)
function getUser(userId) {
  return db.query(`SELECT * FROM users WHERE id = ${userId}`);
}

// ✅ Parameterized Query (what you should use)
function getUser(userId) {
  return db.query('SELECT * FROM users WHERE id = $1', [userId]);
}
```

> 💡 **NOTE:** CodeRabbit is **especially valuable when using AI to write code** — because AI commonly introduces exactly the class of security issues CodeRabbit is trained to catch (hard-coded secrets, unvalidated inputs, unauthenticated endpoints).

---

## ✍️ Prompt Engineering

Better prompts consistently produce better results. Use this formula:

### The Prompt Formula

```
[Context] + [Specific Task] + [Input/Output Format] + [Constraints] + [Examples]
```

### Weak vs. Strong Prompts

```
❌ Weak: "add authentication"

✅ Strong: "Add JWT authentication middleware to the Express router. 
   Input: Bearer token in Authorization header.
   Output: Attach decoded user object to req.user, return 401 if invalid.
   Use jsonwebtoken package. Tokens expire in 24h. 
   Handle: missing token, expired token, invalid signature separately."
```

### Prompt Checklist

- [ ] Specific about input parameters and types
- [ ] Clear about expected output format
- [ ] Describes error handling requirements
- [ ] Specifies coding style/pattern preferences
- [ ] Mentions relevant libraries or framework versions
- [ ] Includes example input/output if helpful

### Advanced Prompt Techniques

**Chain of thought:** Ask it to think step-by-step
```
Think through the edge cases first, then write the implementation.
```

**Persona prompting:**
```
Act as a senior security engineer reviewing this API endpoint.
```

**Constraint prompting:**
```
Implement this WITHOUT using external libraries. Pure Node.js only.
```

**[→ Anthropic Prompt Engineering Guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)**

---

## 📋 Quick Reference Card

### Install All Tools

```bash
# GitHub Copilot
# → Install "GitHub Copilot Chat" from VS Code Extensions

# Claude Code
npm install -g @anthropic-ai/claude-code
claude  # then authenticate

# Gemini CLI
npm install -g @google/gemini-cli
gemini auth login
gemini

# CodeRabbit CLI
brew tap coderabbit-ai/tap && brew install coderabbit
# or: npm install -g @coderabbit/cli
coderabbit auth login

# OpenClaw
# → Visit openclaw.ai for the one-line quick start
```

---

### Copilot Shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Open Chat | `Ctrl+Alt+I` | `Cmd+Alt+I` |
| Accept suggestion | `Tab` | `Tab` |
| Accept one word | `Alt+→` | `Option+→` |
| Next suggestion | `Alt+]` | `Option+]` |
| Previous suggestion | `Alt+[` | `Option+[` |

---

### Claude Code Thinking Modes

```bash
think           # Quick analysis
think hard      # Deep reasoning
think harder    # Thorough analysis
ultrathink      # Maximum depth (architecture, complex bugs)
```

---

### CodeRabbit PR Commands

```
@coderabbit AI summary           # Regenerate PR summary
@coderabbit AI review            # Incremental review
@coderabbit AI full review       # Complete new review
@coderabbit AI resolve           # Resolve comments
@coderabbit AI generate docstrings
@coderabbit AI generate sequence diagram
@coderabbit AI plan              # Generate implementation plan
@coderabbit AI pause / resume
```

---

### Key Takeaways

1. **AI speeds up implementation — you make the decisions**
2. **Use the right tool for the job** — each tool has its specialty
3. **Always verify AI-generated code** — test edge cases, check logic
4. **Security is your responsibility** — AI doesn't know your security context
5. **Better prompts = better results** — be specific about inputs, outputs, constraints
6. **Combine tools strategically** — the combination is more powerful than any single tool

---

## 🔗 Resources & Links

| Resource | Link |
|----------|------|
| GitHub Copilot | [github.com/features/copilot](https://github.com/features/copilot) |
| Copilot Docs | [docs.github.com/en/copilot](https://docs.github.com/en/copilot) |
| VS Code Download | [code.visualstudio.com](https://code.visualstudio.com) |
| Claude Code Docs | [docs.anthropic.com/en/docs/claude-code](https://docs.anthropic.com/en/docs/claude-code) |
| Anthropic Console | [console.anthropic.com](https://console.anthropic.com) |
| Gemini CLI GitHub | [github.com/google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) |
| Google AI Studio | [aistudio.google.com](https://aistudio.google.com) |
| CodeRabbit | [coderabbit.ai](https://coderabbit.ai) |
| CodeRabbit Docs | [docs.coderabbit.ai](https://docs.coderabbit.ai) |
| Code Review Bench | [martian.ai/code-review-bench](https://martian.ai) |
| OpenClaw | [openclaw.ai](https://openclaw.ai) |
| MCP Server Registry | [github.com/modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) |
| Prompt Engineering | [docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) |
| GitHub Student Pack | [education.github.com/pack](https://education.github.com/pack) |

---

<div align="center">

*Based on the tutorial by Bo KS — AI-Assisted Coding Tutorial*  
*Feel free to contribute additions, corrections, or new workflow patterns via PR!*

⭐ If this was useful, star the repo!

</div>
