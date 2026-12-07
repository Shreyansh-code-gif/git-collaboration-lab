# Contributing

Thanks for helping improve Git Collaboration Lab.

## Development setup

- Install Node.js 22 or newer.
- Clone the repository and enter its directory.
- No third-party dependencies are required.

```bash
git clone https://github.com/Shreyansh-code-gif/git-collaboration-lab.git
cd git-collaboration-lab
npm test
```

## Contribution workflow

1. Open an issue for a substantial change or exercise improvement.
2. Create a focused branch from the latest `main`.
3. Add or update tests for behavior changes.
4. Run `npm test` locally.
5. Open a pull request and complete the PR template.
6. Address review feedback and wait for required checks before merge.
7. Delete the branch after merge.

Use clear commit messages such as `feat: add task priority` or `docs: clarify rebase recovery`. Keep pull requests focused and explain risk and rollback.

## Exercise safety

Run reset, rebase, conflict, and history-recovery exercises only on the named disposable branches. Never perform destructive demonstrations on `main` or a branch shared with other people. Read the cleanup section before beginning each exercise.

Do not commit local task data, `.env` files, credentials, generated dependencies, or machine-specific paths.
