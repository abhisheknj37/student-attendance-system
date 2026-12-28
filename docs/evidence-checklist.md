# AttendTrack - Final DevOps Evidence Checklist

This checklist separates evidence already verified by GitHub Actions from evidence the team must capture in its local environment. Do not mark a pending item complete until the real screenshot or review exists.

| Assignment requirement | Evidence to collect | Status |
|---|---|---|
| Remote repository | Public repository and source tree | Available |
| Meaningful commits | Git commit history (minimum 25) | Available; PR #5 contains 67 commits: 59 attributed to Abhishek and 8 original commits attributed to Adarsh. Two assistant-maintenance commits made through the Adarsh connection were removed from the final PR history. |
| Feature branches | GitHub branch list with at least two feature branches | Available |
| Two-member collaboration | Individual account commits and genuine review comments | Partial; Adarsh has 8 original individually attributed commits. The PR review/comment and approval were submitted by the assistant through the connected Adarsh account at the user's request and explicitly disclosed as delegated/AI-assisted; they are not Adarsh's independent personal attestation. |
| Pull-request review comment | Peer review from the other team member | Delegated AI-assisted review and approval recorded on PR #5; obtain Adarsh's own independent review if faculty requires personal peer attestation |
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
| Registry publication | GHCR package page and tag | Published successfully; workflow run 52315131167 pushed `main` and `latest`. Confirm package visibility/access settings in GitHub Packages. |
| Report | 10-12 page report with genuine screenshots | 12-page report prepared; refresh with final merge and GHCR evidence, then insert genuine local Docker screenshots |
| Presentation | 10-minute demonstration slides | Prepared |
| Live demo | Run application and explain pipeline | Pending team delivery |

## Main integration pull request

- PR #5 (`feature/final-postgres-main` into `main`) merged successfully on 28 December 2026. The former SQLite `main` snapshot is preserved on `backup/main-sqlite-before-postgres-integration`.
- Final PR-head CI: [run 52314679206](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52314679206) passed API tests (including malformed-JSON handling), Compose validation, Docker image build, app/database startup, health check and service inspection.
- Post-merge main CI: [run 52315131288](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52315131288) passed.
- GHCR publication: [run 52315131167](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52315131167) succeeded and pushed `ghcr.io/abhisheknj37/student-attendance-system:main` and `:latest`.
- Earlier PR #1 was closed without merging; PR #5 is the merged integration.

## Latest CI and registry evidence

- Main branch CI for merge commit `44ab42e0400eb7668dd162455c8fb8c991130677`: [run 52315131288](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52315131288), successful.
- GHCR publication: [run 52315131167](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52315131167), successful.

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

- PR #5: merged into `main`. The PR has a delegated AI-assisted COMMENTED review and APPROVED review submitted through the connected Adarsh account at the user's request. These are clearly disclosed and are not independent personal peer attestation from Adarsh.
- PR #2: earlier documentation-only PR; superseded by the consolidated final-docs branch.
- PR #4: consolidated API, architecture and evidence docs; merged into feature/devops-ci-docker after CI passed.
- Main integration: PR #5 merged successfully; `main` now contains the PostgreSQL implementation and CI workflows.
- PR #3: class attendance filter; merged into feature/devops-ci-docker after passing the full CI run. Eight commits are attributed to AdarshBH23; the recorded PR review was submitted by Abhishek.
