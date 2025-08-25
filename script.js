const ROWS = 2;
const COLS = 5;
const MAX_ATTEMPTS = 5;

let nemoIndex;
let attempts;
let finished;

const gridEl = document.getElementById("grid");
const statusEl = document.getElementById("status");
const chancesLabel = document.getElementById("chancesLabel");
const resetBtn = document.getElementById("resetBtn");

function randInt(n) {
  return Math.floor(Math.random() * n);
}

function init() {
  gridEl.innerHTML = "";
  nemoIndex = randInt(ROWS * COLS);
  attempts = 0;
  finished = false;
  chancesLabel.textContent = MAX_ATTEMPTS;
  statusEl.textContent = "Start guessing where Nemo is!";

  for (let i = 0; i < ROWS * COLS; i++) {
    const btn = document.createElement("button");
    btn.className = "tile";
    btn.dataset.index = i;
    gridEl.appendChild(btn);
  }
}

function handleClick(e) {
  if (finished) return;
  const btn = e.target;
  if (!btn.classList.contains("tile")) return;

  const index = parseInt(btn.dataset.index);
  attempts++;

  if (index === nemoIndex) {
    btn.classList.add("found");
    btn.textContent = "🐠";
    statusEl.textContent = " You found Nemo in " + attempts + " attempts!";
    finished = true;
  } else {
    btn.classList.add("miss");
    if (attempts >= MAX_ATTEMPTS) {
      statusEl.textContent = "Out of chances! Nemo was at tile " + (nemoIndex + 1);
      finished = true;
      // Show Nemo
      const nemoBtn = document.querySelector(`[data-index='${nemoIndex}']`);
      nemoBtn.classList.add("found");
      nemoBtn.textContent = "🐠";
    } else {
      statusEl.textContent = "Wrong! Attempts used: " + attempts;
    }
  }
}

gridEl.addEventListener("click", handleClick);
resetBtn.addEventListener("click", init);

init();
