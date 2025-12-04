// Simple calculator logic — guarded and DOM-ready
document.addEventListener("DOMContentLoaded", () => {
  const mainDisplay = document.getElementById("mainDisplay");
  const smallDisplay = document.getElementById("smallDisplay");

  if (!mainDisplay || !smallDisplay) {
    // If the expected DOM nodes are missing, fail gracefully
    // so the rest of the page can still function.
    // eslint-disable-next-line no-console
    console.error("Calculator displays not found in DOM.");
    return;
  }

  let current = "0";
  let previous = null;
  let operation = null;
  let resetNext = false;

  function updateDisplays() {
    mainDisplay.textContent = current;
    smallDisplay.textContent =
      previous !== null ? `${previous} ${operation || ""}` : "";
  }

  function appendNumber(n) {
    if (resetNext) {
      current = "0";
      resetNext = false;
    }
    if (n === "." && current.includes(".")) return;
    if (current === "0" && n !== ".") current = n;
    else current += n;
  }

  function chooseOperation(op) {
    if (previous === null) {
      previous = current;
    } else if (!resetNext) {
      compute();
      previous = current;
    }
    operation = op;
    resetNext = true;
  }

  function compute() {
    if (operation === null || previous === null) return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    let res = 0;
    switch (operation) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        res = b === 0 ? "Error" : a / b;
        break;
      default:
        return;
    }
    current = String(roundResult(res));
    operation = null;
    previous = null;
    resetNext = true;
  }

  function roundResult(val) {
    if (typeof val !== "number" || !isFinite(val)) return val;
    return Math.round((val + Number.EPSILON) * 100000000) / 100000000;
  }

  function clearAll() {
    current = "0";
    previous = null;
    operation = null;
    resetNext = false;
  }
  function deleteLast() {
    if (resetNext) {
      current = "0";
      resetNext = false;
      return;
    }
    current = current.length > 1 ? current.slice(0, -1) : "0";
  }
  function percent() {
    current = String(parseFloat(current) / 100);
  }
  function plusMinus() {
    current = String(parseFloat(current) * -1);
  }

  // Attach button handlers safely
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const num = btn.dataset.number;
      const action = btn.dataset.action;
      if (num !== undefined) {
        appendNumber(num);
        updateDisplays();
        return;
      }
      if (action) {
        if (action === "clear") {
          clearAll();
          updateDisplays();
          return;
        }
        if (action === "delete") {
          deleteLast();
          updateDisplays();
          return;
        }
        if (action === "percent") {
          percent();
          updateDisplays();
          return;
        }
        if (action === "plusminus") {
          plusMinus();
          updateDisplays();
          return;
        }
        if (action === "=") {
          compute();
          updateDisplays();
          return;
        }
        // operator
        chooseOperation(action);
        updateDisplays();
      }
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") {
      appendNumber(e.key);
      updateDisplays();
      return;
    }
    if (e.key === ".") {
      appendNumber(".");
      updateDisplays();
      return;
    }
    if (e.key === "Backspace") {
      deleteLast();
      updateDisplays();
      return;
    }
    if (e.key === "Escape") {
      clearAll();
      updateDisplays();
      return;
    }
    if (e.key === "Enter" || e.key === "=") {
      compute();
      updateDisplays();
      return;
    }
    if (["+", "-", "*", "/"].includes(e.key)) {
      chooseOperation(e.key);
      updateDisplays();
      return;
    }
  });

  updateDisplays();
});
