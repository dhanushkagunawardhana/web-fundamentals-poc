const form = document.querySelector("#calc");
const output = document.querySelector("#out");

form.addEventListener("submit", process);

function process(event) {
  event.preventDefault();

  const num1 = Number(document.querySelector("#num1").value);
  const num2 = Number(document.querySelector("#num2").value);
  const op = document.querySelector("#op").value;

  // TODO: Read num3 and op2 from the new form controls.
  // TODO: Move the switch into calculate(n1, operation, n2) and reuse it twice.
  // Nest the calls: calculate(calculate(num1, op, num2), op2, num3).

  let result;

  switch (op) {
    case "+":
      result = add(num1, num2);
      break;

    case "-":
      result = sub(num1, num2);
      break;

    case "*":
      result = mult(num1, num2);
      break;

    case "/":
      result = div(num1, num2);
      break;

    default:
      break;
  }

  output.textContent = `Answer = ${result}`;
}

function add(n1, n2) {
  return n1 + n2;
}

function sub(n1, n2) {
  return n1 - n2;
}

function mult(n1, n2) {
  return n1 * n2;
}

function div(n1, n2) {
  if (n2 === 0) {
    return "Cannot divide by zero";
  }

  return n1 / n2;
}
