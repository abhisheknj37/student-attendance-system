# Merge-conflict exercise - AttendTrack

The coursework asks the team to demonstrate one deliberate merge conflict and its resolution. The exercise must be performed by the two team members in their Git environments. The steps below are instructions, not evidence that the exercise has already happened.

## Preparation

Both members should pull the latest `feature/devops-ci-docker` branch and confirm they start from the same commit.

## Create two conflicting branches

Abhishek:

```bash
git checkout feature/devops-ci-docker
git pull
git checkout -b exercise/conflict-abhi
```

Adarsh should independently start from the same original development-branch commit:

```bash
git checkout feature/devops-ci-docker
git pull
git checkout -b exercise/conflict-adarsh
```

Both members edit the line below in this file, choosing different final wording:

`Merge-conflict lab status: planned - edit this same line on both branches.`

Each member commits and pushes their own branch.

## Trigger and resolve the conflict

1. Open a PR for `exercise/conflict-abhi` into `feature/devops-ci-docker` and merge it after review.
2. Update `exercise/conflict-adarsh` with the latest development branch.
3. Git should report a conflict because both branches edited the same line.
4. Open the file and resolve the `<<<<<<<`, `=======` and `>>>>>>>` markers by combining the useful wording.
5. Run `npm test`, commit the resolution and push the branch.
6. Open the second PR and merge it after the peer review and CI checks pass.

## Evidence to save

- Screenshot 1: the two different edits before integration.
- Screenshot 2: GitHub or terminal showing the merge conflict.
- Screenshot 3: editor showing the resolved final text and no conflict markers.
- Screenshot 4: conflict-resolution commit in Git history.
- Screenshot 5: both pull requests and the reviewer comment.

## Evidence log

- Conflict branch names: pending.
- Conflict screenshot: pending.
- Resolution screenshot: pending.
- Conflict-resolution commit URL: pending.
- Peer reviewer and PR URL: pending.

Do not use fabricated screenshots or claim that the conflict exercise is complete before both members perform it.
