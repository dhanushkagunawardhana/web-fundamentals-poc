// 1. Keep the numbers and find the page elements.
const numbers = [];
const form = document.querySelector("#number-form");
const input = document.querySelector("#number");
const sortButton = document.querySelector("#sort");
const arrayOutput = document.querySelector("#array-output");
const chart = document.querySelector("#chart");

// 2. Show the current array and draw one bar for each number.
function render() {
  arrayOutput.textContent = `[${numbers.join(", ")}]`;
  chart.replaceChildren();

  for (const number of numbers) {
    const column = document.createElement("div");
    column.className = "flex min-w-10 flex-col items-center";

    const bar = document.createElement("div");
    bar.className = "w-8 bg-blue-500";
    bar.style.height = `${(number / 100) * 140}px`; // Use a fixed 0–100 scale.

    const label = document.createElement("span");
    label.textContent = number;

    column.append(bar, label);
    chart.append(column);
  }
}

// 3. Add the entered number to the end of the array.
function addNumber(event) {
  event.preventDefault();
  numbers.push(Number(input.value));
  input.value = "";
  input.focus();
  render();
}

// 4. Sort numbers from smallest to largest, then redraw the bars.
function sortNumbers() {
  numbers.sort((a, b) => a - b);
  render();
}

// Connect the buttons and show the empty array on first load.
form.addEventListener("submit", addNumber);
sortButton.addEventListener("click", sortNumbers);
render();
