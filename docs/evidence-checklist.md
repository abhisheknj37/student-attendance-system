# DevOps Project Evidence Checklist

Capture genuine screenshots from the actual GitHub and Docker environments. Do not use recreated or mock screenshots.

| Requirement | Evidence | Status at this draft |
|---|---|---|
| Remote repository | Repository page and file structure | Available |
| Meaningful commits | Commit list; target at least 25 | Branch history currently exceeds 25 commits; authorship is currently attributed to repository owner |
| Feature branches | Branch list showing at least two feature branches | Available |
| Pull request review | Real peer review and review comment | Pending Adarsh |
| Merge conflict | Conflicting edits and final resolution | Pending team exercise |
| Architecture document | This document and diagram | Available |
| CI tests | Green run showing PostgreSQL tests | Verified |
| Intentional CI failure | Failed test run, then corrected run | Verified in isolated lab branch |
| Docker image | `docker images` output | CI image build verified; local screenshot pending |
| Running containers | `docker ps` output | Compose startup verified in CI; local screenshot pending |
| Compose services | `docker compose ps` | Verified in CI; local screenshot pending |
| Persistent volume and network | Docker volume/network inspection | Configured; local screenshot pending |
| Registry package | GHCR package page and tags | Workflow configured; publishing pending |
| Report | 10–12 page PDF with screenshots | Draft/report evidence slots pending |
| Live demo | 10-minute lab demonstration | Pending |

## Verified GitHub Actions evidence
- Main feature CI: `https://github.com/abhisheknj37/student-attendance-system/actions/runs/52270141864`
- Deliberate failing test: `https://github.com/abhisheknj37/student-attendance-system/actions/runs/52268363558`
- Corrected passing test: `https://github.com/abhisheknj37/student-attendance-system/actions/runs/52268421151`

## Docker evidence commands
Run from the repository root:
```bash
docker images
docker ps
docker compose ps
docker network inspect student-attendance-system_attendance-net
docker volume ls
```

Confirm the generated network and volume names using `docker network ls` and `docker volume ls` before taking screenshots.
