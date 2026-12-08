# GitSecondRepo

This is my second Git repository. This README is the only tracked file.

## Explore the repository

Create a local copy, inspect the tracked files, and read the commit history.

```sh
git clone https://github.com/AdityaGit8009/GitSecondRepo.git
cd GitSecondRepo
git ls-files
git log --oneline
```

`git ls-files` lists the files Git tracks. `git log --oneline` shows each commit's short hash and subject.

## Practice staging a change

In a local clone, create a branch for the exercise.

```sh
git switch -c practice/readme-edit
```

Add a sentence to the end of README.md and save it. Inspect the change, stage it, then inspect what will go into the commit.

```sh
git diff -- README.md
git add -- README.md
git diff --cached -- README.md
git commit -m "Record a practice edit"
```

Run `git log -1 --oneline` to see the new commit on your local practice branch.
