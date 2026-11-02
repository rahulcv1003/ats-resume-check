# GitHub repository

Repository: https://github.com/rahulcv1003/ats-resume-check

Visibility: private. Default branch: `main`. The repository stores source code; GitHub Pages and automatic deployment are not enabled.

The initial upload used the connected GitHub integration because command-line Git on the local computer had no GitHub credentials. Uploaded blob hashes and the complete source tree were checked against the local commit. No personal access token was created or written into this project.

## Recommended workflow from a new clone

Sign in to GitHub through your preferred Git client, then clone the private repository. Follow [setup](SETUP.md), create a feature branch, commit your change, push it, and open a pull request. The GitHub check workflow runs automatically.

```sh
git clone https://github.com/rahulcv1003/ats-resume-check.git
cd ats-resume-check
git switch -c feature/my-change
# Make and verify your change.
git add <changed-files>
git commit -m "Describe the change"
git push -u origin feature/my-change
```

Replace `<changed-files>` with the paths you intend to commit. Never place a password or access token in the repository URL, documentation, or environment example.

## Continuing in the original local folder

The original local folder has its earlier development history. GitHub was initialized separately when the connected integration performed the upload. The source snapshots match, but the commit IDs differ.

After signing command-line Git into GitHub, reconcile the two histories once:

```sh
git status
git fetch origin
git merge --allow-unrelated-histories origin/main
git branch --set-upstream-to=origin/main main
```

Start with a clean working tree, or commit your current work first. This merge preserves both histories; it does not replace local files with a hard reset. If later edits have introduced conflicts, review and resolve them before pushing. Once reconciled, use normal `git pull`, feature branches, and `git push`.

The old `.openai/` configuration remains local and is ignored; it is not required to run the site. Resumes and test fixtures are not uploaded with the source.
