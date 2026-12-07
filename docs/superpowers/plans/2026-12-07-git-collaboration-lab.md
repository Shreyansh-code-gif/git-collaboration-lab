# Git Collaboration Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a dependency-free Node.js Task Board and a practical Git/GitHub collaboration curriculum in `git-collaboration-lab`.

**Architecture:** A small ES-module CLI delegates task behavior to a domain module and JSON persistence module. Node's built-in test runner verifies the domain, storage, and CLI; GitHub Actions runs the suite across a Node.js matrix. Documentation provides isolated, safe exercises using the sample project.

**Tech Stack:** Node.js 22+, JavaScript ES modules, `node:test`, `node:assert`, Git, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-07-git-collaboration-lab-design.md`

## Global Constraints

- Node.js runtime floor: 22.
- CI matrix: Node.js 22 and 24.
- Use ES modules and Node.js built-ins only; no third-party dependencies.
- Task data is local JSON and must not be committed.
- Destructive Git demonstrations must use disposable branches, never `main`.
- Every behavior change follows RED → GREEN → REFACTOR, with the failing test observed first.
- GitHub Actions permissions are least-privilege (`contents: read`).

## Review Focus

- Empty or whitespace-only titles must be rejected; test `createTask` with `"   "`.
- Missing task file must behave as an empty task list; test `loadTasks` on a nonexistent path.
- Malformed JSON must return a useful error and must not silently replace the file; test invalid JSON input.
- Completing an unknown task ID must not mutate stored tasks; test the returned error and unchanged file.
- User-provided task titles/assignees containing spaces and Unicode must round-trip through JSON and the CLI.

---

## File structure

- `package.json`: project metadata and `start`/`test` scripts.
- `.gitignore`: excludes `node_modules/`, `.DS_Store`, logs, and local task data.
- `.editorconfig`: consistent text formatting.
- `src/task-board.js`: `createTask`, `completeTask`, and `listTasks` domain behavior.
- `src/task-store.js`: `loadTasks` and `saveTasks` JSON persistence.
- `src/cli.js`: CLI argument parsing and output.
- `tests/task-board.test.js`: domain tests.
- `tests/task-store.test.js`: persistence tests with temporary directories.
- `tests/cli.test.js`: CLI integration tests using child processes and isolated data paths.
- `.github/workflows/ci.yml`: Node.js 22/24 test matrix.
- `.github/pull_request_template.md`, `.github/ISSUE_TEMPLATE/bug_report.yml`, `.github/ISSUE_TEMPLATE/workflow_exercise.yml`: collaboration templates.
- `docs/BRANCHING_STRATEGY.md`: feature, release, and hotfix branches.
- `docs/PULL_REQUEST_REVIEW.md`: PR description, review, requested changes, and follow-up.
- `docs/MERGE_CONFLICTS.md`: controlled conflict creation, resolution, verification, and cleanup.
- `docs/REBASE_GUIDE.md`: interactive rebase and safe handling of published history.
- `docs/HISTORY_RECOVERY.md`: cherry-pick, revert, reset, reflog, and recovery decision guide.
- `docs/RELEASE_WORKFLOW.md`: SemVer, annotated tags, and GitHub releases.
- `CONTRIBUTING.md`, `SECURITY.md`, `README.md`: contributor rules, security boundaries, and project entry point.

## Task 1: Task domain model

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `.editorconfig`
- Create: `src/task-board.js`
- Create: `tests/task-board.test.js`

**Interfaces:**
- Produces `createTask({ title, assignee }) -> Task`, where `Task` is `{ id, title, assignee, status, createdAt }`.
- Produces `completeTask(tasks, taskId) -> Task[]`; unknown IDs throw an error with a stable, user-readable message.
- Produces `listTasks(tasks) -> Task[]`; it returns a copy so callers cannot mutate the input array accidentally.
- New tasks use `crypto.randomUUID()`, status `"open"`, and an ISO timestamp.

- [ ] **Step 1: Write failing domain tests** for valid task creation, default assignee `"Unassigned"`, title trimming, whitespace-only title rejection, completion state, unknown task ID, and non-mutating list behavior.
- [ ] **Step 2: Run `node --test tests/task-board.test.js`** and confirm the tests fail because the module/functions do not yet exist.
- [ ] **Step 3: Implement the minimal domain functions** in `src/task-board.js` with validation and immutable array updates.
- [ ] **Step 4: Run `node --test tests/task-board.test.js`** and confirm all domain tests pass.
- [ ] **Step 5: Run `node --test`** and confirm the complete current suite passes.
- [ ] **Step 6: Commit** with `feat: add task board domain model`.

## Task 2: JSON persistence

**Files:**
- Create: `src/task-store.js`
- Create: `tests/task-store.test.js`
- Modify: `.gitignore`

**Interfaces:**
- Consumes `Task` records from Task 1.
- Produces `loadTasks(filePath) -> Promise<Task[]>`.
- Produces `saveTasks(filePath, tasks) -> Promise<void>`.
- A missing file returns `[]`; malformed JSON and invalid document shape throw an informative error. Saving creates parent directories and writes UTF-8 JSON with a trailing newline.

- [ ] **Step 1: Write failing persistence tests** for round-trip save/load, missing file, malformed JSON, invalid top-level shape, and creating a missing parent directory.
- [ ] **Step 2: Run `node --test tests/task-store.test.js`** and confirm the expected missing-module failures.
- [ ] **Step 3: Implement `loadTasks` and `saveTasks`** using `node:fs/promises` and `node:path`.
- [ ] **Step 4: Run `node --test tests/task-store.test.js`** and confirm all storage tests pass.
- [ ] **Step 5: Add `/data/` and `/node_modules/` to `.gitignore`; add `data/.gitkeep` only if needed to show the local-data location.**
- [ ] **Step 6: Run `node --test`** and confirm all domain and storage tests pass.
- [ ] **Step 7: Commit** with `feat: add JSON task persistence`.

## Task 3: CLI and end-to-end behavior

**Files:**
- Create: `src/cli.js`
- Create: `tests/cli.test.js`
- Modify: `package.json`

**Interfaces:**
- Consumes `createTask`, `completeTask`, `listTasks`, `loadTasks`, and `saveTasks`.
- CLI syntax: `node src/cli.js add <title> [assignee]`, `node src/cli.js list`, and `node src/cli.js complete <id>`.
- `TASK_BOARD_FILE` environment variable overrides the default `data/tasks.json` path for isolated tests and user-selected storage.
- Invalid commands or input exit nonzero and print usage/help; an empty list prints a clear empty-state message.

- [ ] **Step 1: Write failing CLI tests** for add, list, complete, missing arguments, and unknown task ID using a temporary `TASK_BOARD_FILE`.
- [ ] **Step 2: Run `node --test tests/cli.test.js`** and confirm expected failures.
- [ ] **Step 3: Implement CLI parsing and output** with Node built-ins only.
- [ ] **Step 4: Add package scripts**: `"start": "node src/cli.js"` and `"test": "node --test"`.
- [ ] **Step 5: Run `node --test tests/cli.test.js`** and confirm all CLI tests pass.
- [ ] **Step 6: Run the complete `npm test` suite** and confirm all tests pass.
- [ ] **Step 7: Commit** with `feat: add task board CLI`.

## Task 4: Git collaboration exercises

**Files:**
- Create: `docs/BRANCHING_STRATEGY.md`
- Create: `docs/PULL_REQUEST_REVIEW.md`
- Create: `docs/MERGE_CONFLICTS.md`
- Create: `docs/REBASE_GUIDE.md`
- Create: `docs/HISTORY_RECOVERY.md`
- Create: `docs/RELEASE_WORKFLOW.md`
- Create: `CONTRIBUTING.md`
- Create: `SECURITY.md`

**Interfaces:**
- All exercises use the Task Board sample code from Tasks 1–3.
- Every exercise must state prerequisites, the purpose of each command, expected output/state, safe cleanup, and what should never be done to `main` or a shared branch.
- Conflict exercise must have two local branches editing the same line and show a complete resolution.
- Rebase/history guide must distinguish local-only commits from published/shared commits and explain `revert` versus `reset`.

- [ ] **Step 1: Draft branching and PR review exercises** with exact branch names, example task changes, PR checklist, and review response.
- [ ] **Step 2: Draft merge-conflict exercise** with a deterministic same-line conflict and explicit abort/recovery instructions.
- [ ] **Step 3: Draft rebase and history-recovery exercises** including reflog recovery and force-push safety warnings.
- [ ] **Step 4: Draft release exercise** using `v1.0.0` annotated tags and a GitHub Release.
- [ ] **Step 5: Review each guide** for exact commands, expected state, and cleanup path; remove any command that could affect `main` or a shared branch.
- [ ] **Step 6: Commit** with `docs: add practical Git collaboration exercises`.

## Task 5: GitHub workflow, templates, and project entry point

**Files:**
- Create: `.github/workflows/ci.yml`
- Create: `.github/pull_request_template.md`
- Create: `.github/ISSUE_TEMPLATE/bug_report.yml`
- Create: `.github/ISSUE_TEMPLATE/workflow_exercise.yml`
- Create: `README.md`

**Interfaces:**
- CI runs on pushes to `main`, pull requests targeting `main`, and manual dispatch.
- CI uses Node.js 22 and 24, `npm test`, a bounded timeout, concurrency cancellation, and `permissions: contents: read`.
- No dependency installation step is required because the project uses Node built-ins only.

- [ ] **Step 1: Write the CI workflow** with a Node.js version matrix and least-privilege permissions.
- [ ] **Step 2: Add PR and issue templates** that require problem/context, changes, tests, risk, and rollback notes.
- [ ] **Step 3: Write the README** with purpose, feature map, prerequisites, setup, CLI examples, tests, exercise index, and safety warning.
- [ ] **Step 4: Validate workflow YAML** with a YAML parser if available; otherwise inspect the document and rely on GitHub Actions execution as the authoritative workflow parser.
- [ ] **Step 5: Run `npm test`** and confirm the entire suite passes.
- [ ] **Step 6: Run the sample CLI** using a temporary `TASK_BOARD_FILE` and confirm add/list/complete behavior.
- [ ] **Step 7: Commit** with `ci: add Node.js matrix workflow and collaboration templates`.

## Completion contract

- [ ] `npm test` passes locally with every test reported.
- [ ] CLI add/list/complete works against an isolated JSON file.
- [ ] All six collaboration guides include commands, expected outcomes, and cleanup/safety notes.
- [ ] CI workflow and templates exist and use least privilege.
- [ ] README accurately describes only implemented and verified behavior.
- [ ] No task data, secrets, machine-specific paths, or generated dependencies are committed.
- [ ] Final self-review checks the plan's five Review Focus cases and all scope requirements.
