# Team Git Workflow

## Team
- Abhishek N J
- Adarsh B H

## Working agreement
- Keep `main` as the stable submission branch.
- Create a focused feature branch for each change.
- Use descriptive commit messages that explain the change.
- Make commits while signed into the GitHub account of the person who actually performed the work.
- Open a pull request with a clear scope, testing notes and screenshots where relevant.
- The other member should personally inspect the code and submit a genuine review/comment. A review request alone does not satisfy this requirement. A delegated or AI-assisted review must be disclosed and may not meet a faculty requirement for independent peer review.
- Address feedback and verify green CI before merging.
- Do not create artificial commits, fake reviews or fabricated evidence to inflate contribution history.

## Suggested ownership
| Member | Primary responsibility |
|---|---|
| Abhishek N J | Backend/API, integration tests, GitHub Actions and release coordination |
| Adarsh B H | Frontend improvements, attendance history filtering, Docker/Compose validation and peer reviews |

Both members should understand the application, run the tests, inspect containers and participate in the final demo.

## Pull request checklist
- [ ] Scope is focused and the description explains the change.
- [ ] The author ran relevant tests.
- [ ] No passwords, tokens, environment files or local database files are committed.
- [ ] The other member reviewed the code and left feedback.
- [ ] CI passed for the exact PR head commit.
- [ ] The PR is merged only after the above checks are completed.

## Merge-conflict lab
Use `docs/merge-conflict-lab.md`. Both team members must create separate branches from the same base commit, edit the same harmless documentation line differently, merge one branch, then update and resolve the other branch. Save actual screenshots of conflict markers, resolution, commits and PRs.

## Current integration record
- PR #3 (Adarsh class attendance filter): merged into `feature/devops-ci-docker` after the full CI run passed. Eight commits are attributed to AdarshBH23. Abhishek's review action is recorded.
- PR #1 (earlier main application PR): closed without merging after `main` received a separate SQLite upload.
- PR #5 (clean main integration): integrates the validated PostgreSQL application into `main`; CI passed. A delegated technical review may be submitted using the connected Adarsh account at the repository owner's request; it must be labelled AI-assisted and is not independent personal attestation by Adarsh.
- PR #2 (earlier documentation branch): superseded by the consolidated documentation branch.
- PR #4 (final documentation update): merged into `feature/devops-ci-docker` after CI passed.
- PR #5 latest integration CI passed at run `52313627452`. The GHCR workflow is configured for pushes to `main` and version tags. Verify package publication after merge.
