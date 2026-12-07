# Pull Request and Code Review Workflow

## Prerequisites

- The repository has been cloned and `main` is current.
- The working tree is clean.
- You have a focused feature branch ready to push.

A pull request (PR) is a focused proposal to merge a branch into a target branch. A good PR lets a reviewer understand the intent, inspect the diff, reproduce the checks, and assess risk.

## Open a focused pull request

Create a branch and commit a small change first. Then push it:

```bash
git push -u origin feature/describe-your-change
```

Open the repository's Pull requests tab and select **New pull request**. Set:

- **Base:** `main`
- **Compare:** your feature branch
- **Title:** a clear summary, such as `feat: explain task ownership`
- **Description:** context, implementation, verification, and risk

## Reviewer checklist

- Does the diff solve the stated problem without unrelated changes?
- Are names and behavior understandable?
- Are errors and boundary cases handled?
- Are tests included for behavior changes?
- Does `npm test` pass?
- Are secrets, local data, and generated files absent?
- Is the change compatible with the stated Node.js version floor?

## Respond to review feedback

When a reviewer requests a change:

1. Read the comment and identify the requested behavior.
2. Make the change on the same feature branch.
3. Add or update a test when behavior changes.
4. Run `npm test` locally.
5. Commit and push the update.
6. Reply with what changed and where the reviewer can verify it.

Do not rewrite the branch history while a reviewer may be inspecting it unless the review participants explicitly agree.

## Single-person simulation

This repository can be practiced by one learner. When one person creates both the PR and the review scenario, label it as a **simulated review exercise**. Do not claim that another developer reviewed or approved the code. For genuine review experience, invite a collaborator to review the PR and record their feedback accurately.

## Merge choices

- **Squash and merge:** combines the PR's changes into one commit on the base branch; useful for a short exercise branch with noisy intermediate commits.
- **Merge commit:** preserves the branch structure and all commits.
- **Rebase and merge:** replays commits onto the base branch; the resulting commit SHAs differ from the original branch commits.

Follow the repository's merge policy. Confirm all required checks have completed successfully and resolve review conversations before merging.

## Expected state and cleanup

After a successful review and merge, the pull request is merged, the base branch contains the change, and all required checks are green.

## After merge

```bash
git switch main
git pull --ff-only origin main
git fetch --prune
git branch -d feature/describe-your-change
```

Delete the remote feature branch through GitHub or, when appropriate, with `git push origin --delete feature/describe-your-change`.
