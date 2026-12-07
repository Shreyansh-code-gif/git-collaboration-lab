# Merge Conflict Exercise

This exercise creates a predictable content conflict by editing the same line on two branches. It uses `examples/conflict-playground.md`, not production code, and never changes `main`.

## Prerequisites

- Your working tree is clean: `git status` reports `nothing to commit, working tree clean`.
- You are on an up-to-date `main` branch.

```bash
git switch main
git pull --ff-only origin main
git switch -c exercise/conflict-left
```

## Create the first side

Open `examples/conflict-playground.md` and change only this line:

```text
Owner: unassigned
```

to:

```text
Owner: left branch
```

Save and commit:

```bash
git add examples/conflict-playground.md
git commit -m "docs: set owner from left branch"
```

## Create the second side from main

```bash
git switch main
git switch -c exercise/conflict-right
```

In the same file, change the original `Owner: unassigned` line to:

```text
Owner: right branch
```

Save and commit:

```bash
git add examples/conflict-playground.md
git commit -m "docs: set owner from right branch"
```

## Trigger and inspect the conflict

You are on `exercise/conflict-right`. Merge the left branch:

```bash
git merge exercise/conflict-left
```

Git should report a content conflict in `examples/conflict-playground.md`. Inspect it:

```bash
git status
git diff -- examples/conflict-playground.md
```

The conflict markers look like this:

```text
<<<<<<< HEAD
Owner: right branch
=======
Owner: left branch
>>>>>>> exercise/conflict-left
```

## Resolve it

Edit the file and replace the marker block with one intentional resolution, for example:

```text
Owner: reviewed and agreed
```

Do not leave any `<<<<<<<`, `=======`, or `>>>>>>>` markers. Then stage and commit:

```bash
git add examples/conflict-playground.md
git diff --check
git commit -m "docs: resolve owner conflict"
git status
git log --oneline --graph --decorate -5
```

Expected state: the merge commit exists on `exercise/conflict-right`, the file contains the resolution, and the working tree is clean.

## Abort and recover path

To practice aborting instead of resolving, recreate the conflict and run:

```bash
git merge --abort
git status
```

Expected state: Git returns the branch to the state it had before the merge attempt. If you have manually edited conflicted files after the merge began, save any work you need before aborting.

## Cleanup

Return to `main` and remove the local exercise branches:

```bash
git switch main
git status
git branch -D exercise/conflict-right exercise/conflict-left
```

`-D` is used only because these are disposable local exercise branches and the merge result is intentionally not being retained. Never use this cleanup command on a real feature branch. No exercise branch needs to be pushed to GitHub for this local conflict demonstration.
