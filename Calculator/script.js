// Select display elements
const exprEl = document.getElementById("expr");
const resEl = document.getElementById("res");
const previewEl = document.getElementById("preview");
const keysEl = document.getElementById("keys");
const copyBtn = document.getElementById("copyBtn");

let expression = "";

// Update display
function updateDisplay() {
  exprEl.textContent = expression;
  try {
    if (expression.trim() !== "") {
      let result = eval(expression);
      previewEl.textContent = "= " + result;
    } else {
      previewEl.textContent = "";
    }
  } catch {
    previewEl.textContent = "";
  }
}

// Handle button clicks
keysEl.addEventListener("click", (e) => {
  const btn = e.target;
  const val = btn.getAttribute("data-val");
  const key = btn.getAttribute("data-key");

  if (val) {
    expression += val;
    updateDisplay();
  } else if (key === "Enter") {
    try {
      let result = eval(expression);
      resEl.textContent = result;
      expression = result.toString();
    } catch {
      resEl.textContent = "Error";
    }
  } else if (key === "Backspace") {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (key === "Esc") {
    expression = "";
    resEl.textContent = "0";
    updateDisplay();
  }
});

// Handle keyboard input
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || "+-*/.".includes(e.key)) {
    expression += e.key;
    updateDisplay();
  } else if (e.key === "Enter") {
    try {
      let result = eval(expression);
      resEl.textContent = result;
      expression = result.toString();
    } catch {
      resEl.textContent = "Error";
    }
  } else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    updateDisplay();
  } else if (e.key === "Escape") {
    expression = "";
    resEl.textContent = "0";
    updateDisplay();
  }
});

// Copy result to clipboard
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(resEl.textContent);
  copyBtn.textContent = "COPIED!";
  setTimeout(() => (copyBtn.textContent = "COPY"), 1000);
});
