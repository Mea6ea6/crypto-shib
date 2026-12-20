// Demo calculator: multiplies the entered amount by 5 and shows the result.
const MULTIPLIER = 5;
const input = document.getElementById("num");
const result = document.getElementById("result");

function updateResult() {
  const value = Number(input.value);
  result.textContent = value > 0 ? parseFloat((value * MULTIPLIER).toFixed(8)) : 0;
}

input.addEventListener("input", updateResult);
