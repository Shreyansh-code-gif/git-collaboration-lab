# Git Collaboration Lab — Design

**Date:** 2026-12-07  
**Repository:** `Shreyansh-code-gif/git-collaboration-lab`

## Intent

Build a public, recruiter-facing practical repository that demonstrates how a developer collaborates safely and effectively with Git and GitHub. The repository should teach through a small, runnable sample project and repeatable exercises rather than through command lists alone.

## Audience and success criteria

The intended audience is a technical recruiter or engineering reviewer assessing practical Git collaboration ability, and a learner following the exercises.

Success means that:
- A reviewer can clone the repository, run the sample application, and run its tests using only Node.js built-ins.
- Exercises cover branching, pull requests, merge conflicts, rebasing, history recovery, code review, tags, and releases.
- Every exercise includes a goal, exact commands, expected observations, safety notes, and cleanup instructions.
- The default branch remains stable; disruptive demonstrations happen only on disposable exercise branches.
- GitHub Actions runs the tests on supported Node.js versions for pushes and pull requests.

## Chosen approach

### Approach A — Documentation-only playbook

A collection of carefully written Git guides. It is quick to create but does not provide a meaningful codebase on which to practice conflicts, reviews, and automated checks.

### Approach B — Full-stack task board

A web application with a frontend and backend. It offers realistic code changes but adds framework, dependency, build, and hosting complexity that distracts from the Git collaboration goal.

### Approach C — Hybrid, selected

A small dependency-free Node.js command-line Task Board with tests, plus guided Git/GitHub collaboration exercises. This gives each exercise a real codebase while keeping setup light and repeatable on modest hardware.

## Product scope

### In scope
- Node.js CLI Task Board with JSON-file persistence.
- Create, list, and complete tasks.
- Automated tests with `node:test` and `node:assert`.
- GitHub Actions CI on pushes and pull requests.
- Repository contribution, pull-request, issue, and security guidance.
- Hands-on guides for feature branches, PRs, review feedback, merge conflicts, interactive rebase, cherry-pick, revert/reset, semantic versioning, annotated tags, and GitHub releases.
- Cleanup and recovery commands for each destructive or history-changing exercise.

### Out of scope
- Web frontend, database, authentication, hosted service, or third-party runtime dependencies.
- Pretending there are multiple real contributors; collaboration scenarios will be clearly labelled as simulations when one learner performs both sides.
- Running destructive Git commands against `main` or a shared remote branch.
- Claiming a real team review or production deployment.

## Technical decisions
- Runtime: Node.js 22 or newer; CI matrix initially targets Node.js 22 and 24.
- Language: modern JavaScript using ES modules.
- Tests: Node.js built-in test runner; no test framework dependency.
- Persistence: JSON file under a local `data/` directory; local task data is ignored by Git.
- Dependencies: no third-party runtime or development packages.
- CLI: `node src/cli.js add <title> [assignee]`, `node src/cli.js list`, `node src/cli.js complete <id>`.
- Storage errors, malformed JSON, missing files, invalid task titles, and unknown IDs must have explicit behavior and tests.

## Safety requirements
- Keep `main` clean and protected by normal review discipline.
- Perform conflict, rebase, reset, and revert demonstrations on disposable branches.
- Explain the difference between safe local history edits and rewriting history that has already been shared.
- Never recommend `git push --force` to a shared branch; where force push is demonstrated, use `--force-with-lease` only on a disposable personal exercise branch and explain its risk.
- Never commit local task data, secrets, credentials, or machine-specific paths.

## Architecture

- `src/task-board.js`: task domain operations and validation.
- `src/task-store.js`: JSON persistence and filesystem error handling.
- `src/cli.js`: command parsing, invocation, and human-readable output.
- `tests/`: focused unit and integration tests using temporary directories.
- `docs/`: standalone Git workflow exercises and explanations.
- `.github/workflows/ci.yml`: Node.js matrix test workflow with read-only permissions.

## Delivery sequence

1. Domain model and validation, test-first.
2. JSON persistence, test-first.
3. CLI commands and end-to-end tests.
4. Collaboration exercise documentation and templates.
5. CI, README, contribution guide, and final verification.
