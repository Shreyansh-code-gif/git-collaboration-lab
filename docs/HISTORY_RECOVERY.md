# Git History Recovery: Cherry-Pick, Revert, Reset, and Reflog

These commands solve different problems. Practice them only on a disposable branch until you can predict their effect.

## Prerequisites

- The working tree is clean and `main` is up to date.
- All reset, revert, cherry-pick, and reflog demonstrations stay on disposable local branches.
- Record the commit SHAs you may need to recover before moving branch references.

## Create a recovery branch

```bash
git switch main
git pull --ff-only origin main
git switch -c exercise/history-recovery
```

Make two separate commits to `examples/history-recovery-playground.md`. Record each SHA from `git log --oneline -2`.

## Cherry-pick a commit

Cherry-pick applies the change introduced by an existing commit onto the current branch and creates a new commit:

```bash
git switch -c exercise/cherry-pick-target main
git cherry-pick <commit-sha-from-another-branch>
```

Replace the placeholder with a real commit SHA from your exercise branch. If conflicts occur, resolve them, run checks, stage the files, and finish with `git cherry-pick --continue`; use `git cherry-pick --abort` to stop the operation.

## Revert a commit safely

`git revert` creates a new commit that reverses an earlier commit. It is generally the safer undo operation for history already shared with others:

```bash
git switch exercise/history-recovery
git revert <commit-sha-to-undo>
git log --oneline -3
```

Expected result: the original commit remains in history and a new revert commit reverses its change.

## Understand reset modes

`git reset` moves the current branch reference and changes the index and/or working tree:

| Command | Effect |
|---|---|
| `git reset --soft HEAD~1` | Move HEAD back one commit; keep changes staged |
| `git reset --mixed HEAD~1` | Move HEAD back one commit; keep changes in the working tree, unstaged (default mode) |
| `git reset --hard HEAD~1` | Move HEAD back one commit and discard tracked working-tree/index changes |

Use `reset` to edit your own local, unpublished history. A hard reset can destroy uncommitted work. Confirm `git status` and save anything important before using it.

## Recover a commit using reflog

On the disposable branch, create a small commit and record its SHA. Then move the branch back one commit:

```bash
git reset --hard HEAD~1
git reflog -n 8
```

Find the earlier entry that points to the commit you want back. Restore it on the same exercise branch using the recorded SHA:

```bash
git reset --hard <recovery-commit-sha>
git log --oneline -3
```

The reflog is a local record of recent reference movements. It is not a substitute for a backup and is not shared with GitHub.

## Safety rules

- Never use `reset --hard` on `main` as a learning exercise.
- Prefer `git revert` for undoing commits already pushed to shared branches.
- Never use plain `git push --force` on a shared branch.
- If a personal branch's published history must be rewritten, coordinate first and use `--force-with-lease` only when appropriate.

## Expected state and cleanup

Expected result: the chosen commit can be cherry-picked onto another branch, a revert creates a new inverse commit, and a reset operation can be recovered using its reflog SHA. `main` remains unchanged.

After retaining any notes you want, return to `main` and remove only the disposable branches:

```bash
git switch main
git branch -D exercise/history-recovery exercise/cherry-pick-target
git status
```
