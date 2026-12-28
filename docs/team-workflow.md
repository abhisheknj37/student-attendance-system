# Team Git Workflow

## Team
- Abhishek N J
- Adarsh B H

## Branching model
- `main`: stable submission branch.
- `feature/devops-ci-docker`: application, PostgreSQL, CI and Docker work.
- `feature/project-docs`: architecture and project documentation.
- Create short-lived branches for individual enhancements.

## Collaboration steps
1. Pull the latest target branch.
2. Create a feature branch.
3. Make a focused change and run relevant tests.
4. Commit using a message that describes the change.
5. Push the feature branch and open a pull request.
6. Ask the other member to review the pull request.
7. Address review comments and wait for CI to pass.
8. Merge the reviewed pull request.

## Team responsibilities
| Member | Suggested ownership |
|---|---|
| Abhishek N J | Backend/API, database integration, CI pipeline and tests |
| Adarsh B H | Frontend, UI validation, deployment verification and review |
| Both | Git conflict exercise, documentation, screenshots, report and demo |

Each member must make genuine commits using their own GitHub account. Do not create commits under another member's identity.

## Merge-conflict exercise
For an authentic classroom demonstration:
1. Both members branch from the same base commit.
2. Both edit the same harmless line in `docs/conflict-demo.md) differently.
3. Push both branches.
4. Merge one branch first.
5. Update the other branch from the new base and resolve the conflict.
6. Run tests, commit the resolution and capture screenshots of the conflicting versions and final resolution.

Do not manufacture reviewer comments or attribute work to a member who did not perform it.
