# GitSecondRepo

This is my second Git repository. Practice editing, staging, unstaging, and committing a change.

[Open the live demo on Vercel](https://adityagit-git-practice.vercel.app)

## Browser exercise

Open `index.html` in a browser. Edit the sample README and compare the working and staged versions. Try staging a snapshot, making another edit, and committing only the staged snapshot. Use **Reset exercise** to start again.

The browser simulates Git's file, staging area, and commit states. Use the terminal steps below to practice with Git itself.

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
```

Unstage the edit and compare both diffs again. The staged diff should be empty and the working-tree diff should still show your sentence.

```sh
git restore --staged -- README.md
git diff --cached -- README.md
git diff -- README.md
```

Stage the sentence again and commit it.

```sh
git add -- README.md
git commit -m "Record a practice edit"
```

Run `git log -1 --oneline` to see the new commit on your local practice branch.
