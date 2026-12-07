# Branching Strategy

## Prerequisites

- Git is installed and the repository has been cloned.
- Your working tree is clean and `main` is up to date.

This guide demonstrates a lightweight feature-branch workflow. Keep `main` stable; all examples below start from an up-to-date `main` and use short-lived branches.

## Branch naming

| Branch type | Example | Purpose |
|---|---|---|
| Feature | `feature/add-task-priority` | A user-facing improvement |
| Fix | `fix/task-title-validation` | A focused bug fix |
| Release | `release/0.2.0` | Stabilization before a planned release |
| Hotfix | `hotfix/fix-task-file-error` | An urgent correction based on `main` |
| Exercise | `exercise/merge-conflict` | A disposable learning scenario |

Use lowercase words separated by hyphens. Keep branch names short and describe the change, not the person doing it.

## Feature branch workflow

Start from the latest `main`:

```bash
git switch main
git pull --ff-only origin main
git switch -c feature/add-task-priority
```

Make a small change, run checks, then commit it:

```bash
npm test
git add src tests
git commit -m "feat: add task priority"
```

Push the feature branch and open a pull request:

```bash
git push -u origin feature/add-task-priority
```

The pull request should explain the problem, the change, verification, risk, and rollback. Do not commit directly to `main` for routine feature work.

## Release branch workflow

Create a release branch only when a release needs a stabilization window:

```bash
git switch main
git pull --ff-only origin main
git switch -c release/0.2.0
```

Allow only release-blocking fixes and documentation changes on this branch. Submit those changes through pull requests. Once checks pass, merge the release branch according to the repository's agreed merge policy and tag the release using [Release Workflow](RELEASE_WORKFLOW.md).

## Hotfix branch workflow

A hotfix starts from the current production baseline (`main` in this lab):

```bash
git switch main
git pull --ff-only origin main
git switch -c hotfix/fix-task-file-error
```

Add a regression test, implement the smallest fix, run the complete test suite, and open a pull request. After the fix is merged, include it in the next normal release.

## Expected state and cleanup

After a feature, release, or hotfix pull request has been merged, synchronize `main` and remove the local branch:

```bash
git switch main
git pull --ff-only origin main
git branch -d feature/add-task-priority
```

Replace the branch name with the branch you actually merged. Delete a remote branch through GitHub after merge, or use `git push origin --delete <branch-name>` when appropriate. Keep `main` checked out and confirm `git status` is clean before beginning another exercise.

## Practical rules

- One branch should represent one coherent change.
- Update from `main` before starting a new branch.
- Prefer small commits with action-oriented messages.
- Do not reuse a branch for an unrelated task.
- Delete merged feature branches after confirming the PR is merged.
- Never experiment with `reset --hard`, rebasing, or force-pushing on `main` or a shared branch.
