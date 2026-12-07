# Interactive Rebase Guide

Interactive rebase helps organize commits on a **private, unpublished feature branch**. It can reorder, reword, edit, squash, or drop commits. It rewrites commit IDs, so do not use it casually on history that other people may already have based work on.

## Prerequisites

- The working tree is clean.
- `main` is up to date.
- The exercise branch is local and unpublished; do not use a shared branch.

## Prepare a disposable branch

Start clean and create a local exercise branch:

```bash
git switch main
git pull --ff-only origin main
git switch -c exercise/interactive-rebase
```

Make three small, separate documentation commits in `examples/rebase-playground.md`. For example, append one bullet each time:

```text
- Add first planning note.
- Add second implementation note.
- Add third verification note.
```

Commit each change separately:

```bash
git add examples/rebase-playground.md
git commit -m "docs: add planning note"
# edit and append the second line
git add examples/rebase-playground.md
git commit -m "docs: add implementation note"
# edit and append the third line
git add examples/rebase-playground.md
git commit -m "docs: add verification note"
```

Check the last three commits:

```bash
git log --oneline -3
```

## Reword or squash commits

On Windows, you can set Notepad as the editor for this repository only:

```bash
git config core.editor "notepad"
```

Start an interactive rebase for the last three commits:

```bash
git rebase -i HEAD~3
```

In the todo list, keep the first commit as `pick`, change the second to `squash`, and change the third to `squash`. Save and close the editor. Git then asks for the combined commit message. Keep a clear message, save, and close.

Expected result:

```bash
git log --oneline -3
```

The three exercise commits should now appear as one commit above the base commit. Verify the file still contains all three bullets and run `git status`.

## If a conflict occurs

Resolve the conflicted file, stage it, and continue:

```bash
git status
# edit the conflicted file
git add examples/rebase-playground.md
git rebase --continue
```

To abandon the rebase and return to its pre-rebase state:

```bash
git rebase --abort
```

## Published history warning

- Rebase is appropriate for your own local feature branch before it is shared.
- Do not rebase `main` or a shared branch.
- Do not force-push over another person's work.
- If a personal feature branch was already pushed and you deliberately rewrite it, coordinate first and use `git push --force-with-lease`, never plain `--force`. The lease reduces the chance of overwriting remote updates; it does not make rewriting shared history harmless.

## Expected state and cleanup

Expected result: one consolidated commit remains above `main`, the three lines remain in the example file, and `git status` is clean.

This exercise is local-only. Once you have inspected the result:

```bash
git switch main
git branch -D exercise/interactive-rebase
git status
```

The disposable branch is discarded; `main` remains unchanged.
