# Guide: Learning Agentic Coding with Opencode

> A living document on how to effectively collaborate with AI agents to build, maintain, and evolve software systems.

## 🚀 The Agentic Mindset

Agentic coding is not just about generating code; it's about **context management** and **intent communication**. The agent is an extension of your intent, but it requires clear boundaries and high-quality context to be effective.

### 1. The Context First Principle

Before asking an agent to write code, ask it to **understand**.

- **Good**: "Read my `Layout.astro` and `tailwind.css` to understand my styling conventions."
- **Bad**: "Make a new header."

### 2. The KISE Loop

Adhere to the **Keep It Simple, Essential** framework even when working with AI.

- Agents tend to over-engineer if left unchecked.
- Always challenge the agent: "Is there a simpler way to do this with Vanilla JS?"
- Periodically ask the agent to "identify and remove non-essentials."

### 3. Documentation as a Feedback Loop

- Use your `README.md` and `CHANGELOG` as the agent's "short-term memory."
- By logging changes, you ensure the agent knows exactly what state the project is in.

## 🧪 Verification & Testing

To ensure the agent’s work is functional, use these validation patterns:

1. **The Build Check**: Always run the project's build command after changes.
   - _Command_: `npm run build`
2. **API Probing**: Use the `bash` tool with `curl` to test form endpoints or API routes.
3. **Log Analysis**: Agents can read `stdout` from any bash command. If you encounter a bug, run the dev server and ask the agent to "Analyze the logs for errors."
4. **Headless Testing (Observability)**: For complex UI interactions (like form validation), use the log capture script. This allows the agent to "see" browser console logs and errors directly.
   - _Command_: `node verify--browser_logs.js [duration_seconds]`
   - _Output_: Real-time terminal feedback + `consolelog.txt` for agent analysis.
   - **Case Study**: During the Contact Form implementation, running an automated Playwright test revealed a **CORS error** from `api.web3forms.com`. The agent identified this immediately by reading `consolelog.txt`, proving that the "Agentic Observability" loop works.

## 🧠 The Documentation "Brain" (MCP)

Leverage the **Model Context Protocol (MCP)** to give the agent specialized knowledge without filling the context window.

### 1. Specialized Servers

- **Starwind UI**: Use `npx @starwind-ui/mcp` for Astro component reasoning.
- **Vue & Astro Docs**: Use `uvx documentation-search-enhanced` to query the official Vue 3 and Astro documentation.

### 2. Handling Obscure Docs (e.g., SillyTavern)

If a project is niche, don't rely on the agent's training. Use a crawler:

- _Command_: `npx -y open-docs crawl https://docs.sillytavern.app`
- This creates a local Markdown index. Tell the agent: "Read the file in `/docs/sillytavern/` before answering."

### 3. Best Practices

- **llms.txt**: Always check if a project provides a `/llms.txt` file (like Starwind does). It is the most efficient way for an agent to learn a library. **Pro-tip: Explicitly prompt the agent to read this URL.**
- **Context Hygiene**: Only enable the MCP servers you need for the current task to keep the agent fast and avoid "hallucinations" from overlapping documentation versions.

## 🛠 Fundamentals of Opencode Collaboration

### Search & Discovery

Utilize `grep` and `glob` to give the agent a map of the territory. Never assume the agent knows where a file is.

### Incremental Implementation

Don't ask for a whole feature at once.

1. Define the interface (Types).
2. Create the shell (Component structure).
3. Implement the logic.
4. Verify (LSP checks and manual review).

### The Safety Protocol

- Always explain critical commands (`bash`, `rm`, etc.).
- Use the agent to verify its own work via LSP diagnostics.

## 🔗 Connecting the Workflow to Obsidian (`backlog.md`)

When managing multiple projects and a central personal knowledge base (like an Obsidian Vault), integrating an AI agent with your task management can supercharge productivity.

### 1. The Strategy: Symlink Your Backlog

If you maintain a `backlog.md` (or similar project management file) inside your Obsidian Vault, you can connect it directly to your codebase using symlinks. This avoids duplication and keeps Obsidian as the single source of truth.

**Example Command (Run in your project root):**

```bash
ln -s ~/Documents/Journal__/backlog.md ./backlog.md
```

### 2. Instructing the Agent

Once symlinked, the file is readable and writable by the agent just like any other file in your project directory.

You can start a session by prompting the agent:

- _"Read `backlog.md` and tell me what the next highest priority task is for the `jycom--` project."_
- _"Review `backlog.md` to see my notes on the new blog pagination feature, then propose a plan to implement it."_
- _"I just finished the Contact Form. Please update the `backlog.md` to mark it complete and tell me what's next."_

### 3. Benefits of this Workflow

- **Single Source of Truth:** Your tasks live in Obsidian where you can easily edit them on any device. The agent reads and updates the exact same file.
- **Cross-Project Context:** If `backlog.md` contains tasks for multiple projects, the agent gains context on how the current repository fits into your larger system goals.
- **Zero-Hallucination Tracking:** The agent doesn't need to "remember" what you were working on yesterday; it simply checks the physical markdown file.

---

_This guide evolves with every session. Add new learnings as they emerge._
