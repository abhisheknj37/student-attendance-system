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
- The other member reviews the code and submits a genuine review/comment. A review request alone does not satisfy this requirement.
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
- PR #1 (main application and DevOps pipeline): open and awaiting a genuine review from Adarsh; merge to `main` is still pending.
- PR #2 (earlier documentation branch): superseded by the consolidated documentation branch.
- PR #4 (final documentation update): merged into `feature/devops-ci-docker` after CI passed.
- The latest app CI run for `c36b97f` passed, and the GHCR workflow has been configured for pushes to `main` and version tags.
