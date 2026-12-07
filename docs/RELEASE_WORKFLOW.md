# Release Workflow

This lab uses Semantic Versioning: `MAJOR.MINOR.PATCH`.

- **MAJOR:** an incompatible public API change.
- **MINOR:** backward-compatible functionality.
- **PATCH:** backward-compatible bug fix.

Pre-release identifiers such as `-rc.1` can be used for release candidates. Do not reuse or move a published release tag; create a new version instead.

## Prerequisites

- Node.js 22 or newer and Git are installed.
- `main` is up to date and the working tree is clean.
- The release version has been reviewed and matches the intended `package.json` version.

## Prepare a release

Start with a clean, updated `main` and run the full suite:

```bash
git switch main
git pull --ff-only origin main
npm test
git status
```

Review `package.json` version and the README. For this starter project, the initial package version is `0.1.0`. When the repository is ready for its first documented release, create an annotated tag that matches the approved version:

```bash
git tag -a v0.1.0 -m "Release v0.1.0"
git show --stat --oneline v0.1.0
```

Push the tag:

```bash
git push origin v0.1.0
```

On GitHub, open **Releases → Draft a new release**, select the tag `v0.1.0`, add release notes, and publish when checks and review are complete.

## Local dry-run cleanup

When practicing tag commands without publishing a release, remove only the local test tag and leave the repository on `main`:

```bash
git tag -d v0.1.0
git status
```

Do not run this cleanup after a tag has been pushed or a GitHub Release has been published. Published release tags should not be silently moved or deleted; correct the issue with a new version instead.

## Correct an already published release

Do not move or silently replace an existing public tag. Fix the issue on a normal branch, merge it through a pull request, increment the appropriate version component, and publish a new tag such as `v0.1.1`.

## Verify a release

```bash
git show v0.1.0
git ls-remote --tags origin "v0.1.0"
```

Expected result: the annotated tag points to the intended release commit and the remote advertises the tag.
