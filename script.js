const display = document.getElementById("display");

function append(value) {
  if (display.innerText === "0" || display.innerText === "Error") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function calculate() {
  try {
    const result = eval(display.innerText.replace(/÷/g, '/').replace(/×/g, '*'));
    display.innerText = result;
  } catch {
    display.innerText = "Error";
  }
}
