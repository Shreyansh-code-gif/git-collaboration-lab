# Git Collaboration Lab

A practical, hands-on repository for learning and demonstrating professional Git and GitHub collaboration workflows through a small, dependency-free Node.js Task Board.

[![CI](https://github.com/Shreyansh-code-gif/git-collaboration-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/Shreyansh-code-gif/git-collaboration-lab/actions/workflows/ci.yml)

## What this repository demonstrates

- Feature, release, hotfix, and exercise branch strategies.
- Focused pull requests, review feedback, and merge choices.
- Reproducing and resolving a deterministic merge conflict.
- Interactive rebase for unpublished feature-branch history.
- Cherry-pick, revert, reset, and reflog-based recovery.
- Semantic versioning, annotated tags, and GitHub Releases.
- Automated tests on Node.js 22 and 24 with least-privilege GitHub Actions permissions.

## Sample project: Task Board CLI

The sample application lets you create, list, and complete tasks. It persists data to a local JSON file and uses only Node.js built-ins at runtime and during testing.

### Requirements

- Node.js 22 or newer.
- Git.

### Setup

```bash
git clone https://github.com/Shreyansh-code-gif/git-collaboration-lab.git
cd git-collaboration-lab
npm test
```

No `npm install` is required because the project has no third-party dependencies.

### Try the CLI

```bash
node src/cli.js add "Prepare release notes" "Shreyansh"
node src/cli.js list
```

Copy an ID from the list output and complete that task:

```bash
node src/cli.js complete <task-id>
node src/cli.js list
```

The default store is `data/tasks.json`. The `data/` directory is ignored by Git. To use another file, set `TASK_BOARD_FILE`:

PowerShell:

```powershell
$env:TASK_BOARD_FILE = "$PWD\data\demo-tasks.json"
node src/cli.js list
```

macOS/Linux:

```bash
TASK_BOARD_FILE="$PWD/data/demo-tasks.json" node src/cli.js list
```

### Run tests

```bash
npm test
```

Tests use Node's built-in `node:test` runner and temporary directories. They do not require external services or a database.

## Git collaboration exercises

Follow these guides in order, or choose the workflow you want to practice:

| Guide | Skills covered |
|---|---|
| [Branching Strategy](docs/BRANCHING_STRATEGY.md) | Feature, release, and hotfix branches |
| [Pull Request Review](docs/PULL_REQUEST_REVIEW.md) | PR descriptions, review checklists, feedback, and merge choices |
| [Merge Conflicts](docs/MERGE_CONFLICTS.md) | Controlled same-line conflicts, resolution, and abort |
| [Interactive Rebase](docs/REBASE_GUIDE.md) | Rewording, squashing, rebase continuation, and abort |
| [History Recovery](docs/HISTORY_RECOVERY.md) | Cherry-pick, revert, reset, and reflog |
| [Release Workflow](docs/RELEASE_WORKFLOW.md) | Semantic versions, annotated tags, and GitHub Releases |

Every destructive or history-changing demonstration is designed for a disposable exercise branch. Read the safety and cleanup sections before running commands.

## Collaboration expectations

- Keep `main` stable and use focused branches.
- Add tests for behavior changes and run `npm test` before opening a PR.
- Describe verification, risk, and rollback in the PR description.
- Do not claim a simulated single-person review as a review by another developer.
- Never commit local task data, secrets, or credentials.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## Design and implementation notes

The approved design and implementation plan are preserved in [`docs/superpowers/`](docs/superpowers/) so the project's scope and technical decisions remain reviewable.

## License

MIT. See [LICENSE](LICENSE).
