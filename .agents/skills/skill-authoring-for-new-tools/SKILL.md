---
name: skill-authoring-for-new-tools
description: >-
  Enforces and guides converting any newly created script, utility, automation,
  or reusable workflow in this project into a properly structured Antigravity
  Workspace Skill under .agents/skills/. Use immediately whenever a new tool,
  helper script, build/deploy command, or repeatable procedure is generated.
---

# Authoring a Workspace Skill for Every New Tool

Per `AGENTS.md` Rule 3, **whenever a new tool, script, or repeatable workflow is generated in this project, it must be packaged as a Workspace Skill** so future sessions can discover and execute it reliably.

## Step 1: Decide New Skill vs. Extending an Existing Skill

- **Extend an existing skill** under `.agents/skills/<existing-name>/` if the new tool directly supports that workflow (e.g., adding a second script to `local-preview-and-qa/scripts/`).
- **Create a new skill** under `.agents/skills/<new-skill-name>/` if the tool introduces a distinct capability (e.g., `github-pages-deploy`, `image-webp-optimizer`, `tailwind-build`).
- Use lowercase hyphenated naming (`kebab-case`).

## Step 2: Create the Standard Skill Directory Layout

```text
.agents/skills/<skill-name>/
├── SKILL.md          # Required: YAML frontmatter + concise runbook
├── scripts/          # Executable helper scripts (.ps1, .py, .mjs, etc.)
├── references/       # Optional: bulky reference docs (progressive disclosure)
└── resources/        # Optional: templates or static fixtures
```

## Step 3: Write `SKILL.md` Correctly

1. Start with valid YAML frontmatter containing `name` and `description`:
   ```markdown
   ---
   name: <skill-name>
   description: >-
     Third-person summary of what the tool/workflow does and exact trigger
     conditions for when the agent should use it.
   ---
   ```
2. Link executable scripts using relative paths (`[script-name.ps1](./scripts/script-name.ps1)`) and show exact Windows PowerShell 5.1 invocation syntax (no `&&` chaining or bash-only utilities).
3. Include explicit **Validation Steps** so the agent knows how to verify the tool ran cleanly.
4. Never hardcode secrets, API keys, or machine-specific credentials inside scripts or `SKILL.md`.

## Step 4: Register & Log the New Skill (Mandatory)

1. Add the new skill to the **Skills Index table** in `AGENTS.md`.
2. Record the new tool and skill in `docs/CHANGELOG_ARCHITECTURE.md` (with `Tooling / Skill` type).
3. Update the directory tree and architecture overview in `PROJECT_ARCHITECTURE_AND_SESSIONS.md`.

## Step 5: Validate Before Finishing

- Run a syntax check or dry-run on every new script (e.g., PowerShell parser validation for `.ps1` files).
- Confirm `SKILL.md` frontmatter `name` matches its parent folder name.
