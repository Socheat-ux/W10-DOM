const SECRET_CODE = "2359";

// CHANCES --------------------------------------------------------------
let chanceRemaining = 3;

// DOM ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
const tryAgainButton = document.getElementById("tryAgainButton");

const passwordInput = document.getElementById("passwordInput");
const instructionLabel = document.getElementById("instructionLabel");

// EVENTS ----------------------------------------------------------------
checkButton.addEventListener("click", handleCheck);
tryAgainButton.addEventListener("click", showGame);

passwordInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    handleCheck();
  }
});

// UTILS -----------------------------------------------------------------
function hide(element) {
  element.style.display = "none";
}

function show(element) {
  element.style.display = "block";
}

// VIEWS -----------------------------------------------------------------
function showGame() {
  show(passwordView);
  hide(lostView);
  hide(wonView);

  passwordInput.value = "";
}

function showWin() {
  hide(passwordView);
  hide(lostView);
  show(wonView);
}

function showLost() {
  hide(passwordView);
  hide(wonView);
  show(lostView);

  // Update chances text
  instructionLabel.textContent =
    "Try again (" + chanceRemaining + " chances left)";

  // Hide button if no chances left
  if (chanceRemaining <= 0) {
    hide(tryAgainButton);
  } else {
    show(tryAgainButton);
  }
}

// GAME LOGIC ------------------------------------------------------------
function handleCheck() {
  const passwordEntered = passwordInput.value;

  hide(passwordView);

  if (passwordEntered === SECRET_CODE) {
    showWin();
  } else {
    chanceRemaining--;
    showLost();
  }
}

// MAIN ------------------------------------------------------------------
showGame();

 