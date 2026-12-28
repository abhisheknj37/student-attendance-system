# Team Git Workflow

## Team
- Abhishek N J
- Adarsh B H

## Working agreement
- Keep main stable.
- Create a feature branch for each focused change.
- Use descriptive commit messages that explain the change.
- Open pull requests to main and request review from the other member.
- Run the application and automated tests before requesting review.
- Merge only after review comments are addressed and CI is green.

## Suggested ownership
| Member | Primary responsibility |
|---|---|
| Abhishek N J | Backend/API, automated tests, CI workflow |
| Adarsh B H | Frontend, Docker/Compose, architecture and report |

Both members should review code, validate the full workflow, and contribute commits.

## Pull request checklist
- [ ] Scope is focused and description is complete.
- [ ] Tests were run and results are stated.
- [ ] No passwords, tokens, or local database files are committed.
- [ ] Reviewer has checked the code.
- [ ] CI checks passed.

## Merge-conflict exercise
For the required documented conflict, both members should edit the same harmless documentation line on separate branches, merge one branch, then resolve the conflict in the other branch. Capture the conflict and resolution screenshots and explain the final resolution in the report.