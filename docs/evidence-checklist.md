# AttendTrack - Final DevOps Evidence Checklist

This checklist separates evidence already verified by GitHub Actions from evidence the team must capture in its local environment. Do not mark a pending item complete until the real screenshot or review exists.

| Assignment requirement | Evidence to collect | Status |
|---|---|---|
| Remote repository | Public repository and source tree | Available |
| Meaningful commits | Git commit history (minimum 25) | Available; PR #1 contains 62 commits (49 Abhishek, 8 Adarsh); development branch history contains 58 (50 Abhishek, 8 Adarsh), including the initial repository commit |
| Feature branches | GitHub branch list with at least two feature branches | Available |
| Two-member collaboration | Individual account commits and genuine review comments | Partial; Adarsh has 8 individually attributed commits in PR #3; PR #1 still awaits his review |
| Pull-request review comment | Review submitted by the other team member | Pending for PR #1 |
| Merge conflict | Two branches edit the same line; show conflict markers and resolution | Pending team exercise |
| Architecture document | `docs/architecture.md` and diagram | Available |
| CI on push/PR | GitHub Actions workflow and green run | Verified |
| At least 3 automated tests | PostgreSQL-backed Node test runner | Verified; latest class-filter CI run passed 9 tests |
| Deliberate failing CI and recovery | Failing test run followed by corrected passing run | Verified in isolated lab branch |
| Dockerfile | Root Dockerfile | Available |
| Docker image build | CI build step | Verified |
| Docker Compose app + database | App and PostgreSQL services, health checks | Verified in CI |
| Persistent volume | `attendance_db_data` in Compose | Configured; local volume screenshot pending |
| User-defined bridge network | `attendance-net` in Compose | Configured; local network screenshot pending |
| Registry publication | GHCR package page and tag | Workflow configured for pushes to main and v* tags; successful package push still to verify |
| Report | 10-12 page report with genuine screenshots | 12-page report prepared; local Docker screenshots still required |
| Presentation | 10-minute demonstration slides | Prepared |
| Live demo | Run application and explain pipeline | Pending team delivery |

## Latest PR-head CI

- Commit `ad9a2041104593036b2ce5f5f035da2b37f12cb6`: [pull-request run 52308039212](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52308039212) and [push run 52308035019](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52308035019), both successful.

## Verified GitHub Actions runs

- Main development branch: [run 52270141864](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52270141864)
- Adarsh class-filter feature, all checks passed: [run 52282536814](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52282536814)
- Deliberate failing test: [run 52268363558](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52268363558)
- Corrected passing run: [run 52268421151](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52268421151)

## Local Docker evidence - capture during the demo

From the project root, run these commands and save genuine terminal screenshots:

```bash
docker images
docker ps
docker compose ps
docker network ls
docker volume ls
docker compose logs --tail=50 attendance-app
curl http://localhost:3000/api/health
```

For resource inspection, first obtain the actual Compose-generated names from `docker network ls` and `docker volume ls`, then run `docker network inspect <actual-network-name>` and `docker volume inspect <actual-volume-name>`.

## Merge conflict - capture during the team exercise

1. Both members start from the same development-branch commit.
2. Create separate branches and edit the same harmless line in `docs/merge-conflict-lab.md` differently.
3. Merge the first branch.
4. Update the second branch and show the resulting conflict.
5. Resolve it, run tests, commit the resolution and merge after review.
6. Save screenshots of the conflicting edit, conflict markers, final resolution, commit and PR.

## Final review record

- PR #1: main application / DevOps stack; awaits Adarsh's genuine review.
- PR #2: earlier documentation-only PR; superseded by the consolidated final-docs branch.
- PR #4: consolidated API, architecture and evidence docs; merged into feature/devops-ci-docker after CI passed.
- Main integration: PR #1 remains open and main still needs the application merge.
- PR #3: class attendance filter; merged into feature/devops-ci-docker after passing the full CI run. Eight commits are attributed to AdarshBH23; the recorded PR review was submitted by Abhishek.
