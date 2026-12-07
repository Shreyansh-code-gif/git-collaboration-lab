# Security Policy

## Supported scope

This is a local educational CLI, not a hosted service. It stores task records as JSON in a local file. The project does not request network access, authentication, or third-party runtime dependencies.

## Reporting a concern

Do not publish credentials, personal information, or exploitable details in a public issue. Contact the repository owner privately through GitHub's supported private reporting channel when available.

## Local data and secrets

- The default task store is `data/tasks.json`, which is ignored by Git.
- Do not add API keys, passwords, access tokens, `.env` files, private customer data, or personal records to the repository.
- If a secret is committed, revoke or rotate it first; deleting it from the latest commit does not make the exposed credential safe.
- Treat exercise branches and local test data as disposable.
