# QA Agent Permissions & Tool Approval Policy (`permission.md`)

This document outlines all permissions, terminal commands, and tool execution policies used during the bug reporting and Kanban triage workflow.

---

## 🟢 1. Allowed Commands & Operations (Safe for Auto-Execution)

These commands are strictly required to create issues, upload visual screenshots, and manage Kanban cards without manual intervention:

### A. GitHub CLI (`gh`) Commands
| Command Pattern | Purpose | Risk Level |
|---|---|:---:|
| `gh issue create ...` | Create bug reports with labels, assignees, and attachments | Low |
| `gh issue edit ...` | Update existing bug reports with improved templates/details | Low |
| `gh issue list` / `gh issue view` | Read current issues and triage states | Safe (Read-only) |
| `gh project item-add ...` | Add created issues to Project #1 (`@project5219 healthtimeline`) | Low |
| `gh project item-edit ...` | Move issue card to the **`bug`** column on Kanban | Low |
| `gh project item-list` / `gh project list` | Verify board status and items | Safe (Read-only) |

### B. File & Image Management (PowerShell)
| Command Pattern | Purpose | Risk Level |
|---|---|:---:|
| `Get-ChildItem` / `Test-Path` | Locate uploaded screenshots in `.user_uploaded` | Safe (Read-only) |
| `Copy-Item` | Copy screenshots to workspace for `--attach` upload to GitHub CDN | Low |
| `Set-Content` | Write clean UTF-8 issue bodies to temporary text files for `gh` | Low |
| `Remove-Item` | Clean up temporary files (`issue*.png`, `body*.txt`) after upload | Low |

---

## 🔴 2. Restricted / Forbidden Actions (DO NOT ALLOW)

As previously instructed and established by security guidelines, the agent is strictly prohibited from running:

1. ❌ **`cd` commands**: Never propose or execute directory-change commands.
2. ❌ **Destructive Git actions**: No `git reset --hard`, `git clean -f`, `git push --force`, or branch deletions.
3. ❌ **System / Admin actions**: No registry changes, system file alterations, or arbitrary script downloads.
4. ❌ **Deep-Dive verification loops**: No wasting 10–15 minutes investigating unrelated code. (Keep triage to 1–2 minutes max).
5. ❌ **Asking manual permission on routine bugs**: Never block workflow by asking "Should I submit?" on clear bug descriptions.

---

## ⚡ 3. How to Enable One-Click / Auto-Approval in Antigravity IDE

To prevent the IDE from prompting you with a "Submit" or "Approve" dialog for every command:

### Option A: Enable "Always Proceed" for Terminal Tools (Recommended)
1. Open **Settings** (Gear icon ⚙️ on the bottom left or in the left sidebar).
2. Go to **Agent Settings** -> **Tool Execution Policy** (or **Auto-Execution Policy**).
3. Select **`always-proceed`** (or check *"Auto-approve commands in workspace"*).
4. This allows `gh` and PowerShell file cleanup commands to run instantly without requiring a manual click each time.

### Option B: Command Allowlist
Add the following commands to your **Command Allowlist** in Antigravity Settings:
- `gh issue *`
- `gh project *`
- `Get-ChildItem *`
- `Copy-Item *`
- `Remove-Item *`
- `Set-Content *`
- `Test-Path *`

---

## 📋 Summary
With these settings allowed, whenever you share a bug description and screenshot, the agent will:
1. Verify the defect in 1–2 minutes.
2. Create the GitHub issue with screenshots attached.
3. Place the card into the **`bug`** column on the Kanban board.
4. Return the issue link instantly without interrupting you for permissions.