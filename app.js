const initialText = "# Git practice\n\nAdd a sentence to this README.\n";
const initialCommit = "Start the practice branch";
const file = document.getElementById("readme");
const stageButton = document.getElementById("stage");
const unstageButton = document.getElementById("unstage");
const commitButton = document.getElementById("commit");
const commitForm = document.getElementById("commit-form");
const commitMessage = document.getElementById("message");
const status = document.getElementById("status");
const history = document.getElementById("history");
const unstagedDiff = document.getElementById("unstaged-diff");
const stagedDiff = document.getElementById("staged-diff");

let committedText = initialText;
let stagedText = initialText;

function showDiff(panel, before, after) {
  if (before === after) {
    panel.textContent = "No changes.";
    return;
  }

  const oldLines = before.split("\n");
  const newLines = after.split("\n");
  let start = 0;
  let oldEnd = oldLines.length;
  let newEnd = newLines.length;

  while (start < oldEnd && start < newEnd && oldLines[start] === newLines[start]) {
    start++;
  }
  while (oldEnd > start && newEnd > start && oldLines[oldEnd - 1] === newLines[newEnd - 1]) {
    oldEnd--;
    newEnd--;
  }

  panel.replaceChildren();
  for (const [lines, sign, kind] of [
    [oldLines.slice(start, oldEnd), "−", "removed"],
    [newLines.slice(start, newEnd), "+", "added"],
  ]) {
    for (const line of lines) {
      const row = document.createElement("span");
      row.className = "diff-line " + kind;
      row.textContent = sign + " " + line;
      panel.append(row);
    }
  }
}

function updateChanges() {
  showDiff(unstagedDiff, stagedText, file.value);
  showDiff(stagedDiff, committedText, stagedText);
  stageButton.disabled = file.value === stagedText;
  unstageButton.disabled = stagedText === committedText;
  commitButton.disabled = stagedText === committedText;
}

function addHistory(message) {
  const item = document.createElement("li");
  item.textContent = message;
  history.prepend(item);
}

function resetExercise() {
  committedText = initialText;
  stagedText = initialText;
  file.value = initialText;
  commitMessage.value = "";
  history.replaceChildren();
  addHistory(initialCommit);
  updateChanges();
}

file.addEventListener("input", updateChanges);
commitMessage.addEventListener("input", () => commitMessage.setCustomValidity(""));

stageButton.addEventListener("click", () => {
  stagedText = file.value;
  status.textContent = "Staged the current README snapshot.";
  updateChanges();
});

unstageButton.addEventListener("click", () => {
  stagedText = committedText;
  status.textContent = "Unstaged the file. Your working edit is still in the editor.";
  updateChanges();
});

commitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (stagedText === committedText) return;
  const message = commitMessage.value.trim();
  if (!message) {
    commitMessage.setCustomValidity("Enter a commit message.");
    commitMessage.reportValidity();
    return;
  }

  committedText = stagedText;
  addHistory(message);
  commitMessage.value = "";
  status.textContent = "Committed the staged snapshot.";
  updateChanges();
});

document.getElementById("reset").addEventListener("click", () => {
  resetExercise();
  commitMessage.setCustomValidity("");
  status.textContent = "Exercise reset.";
});

resetExercise();
