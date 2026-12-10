# Activity 03: Upgrade the calculator

**After lesson 03.** Extend the [calculator lesson](../../lessons/03-calculator/) to use three numbers and two independently selected operations:

**First number → first operation → second number → second operation → third number.**

Give students the [task folder](task/). It starts with the working two-number calculator. Open [task/index.html](task/index.html) in a browser and follow the TODO comments. Use the [worked solution](solution/index.html) and [its JavaScript](solution/main.js) after students try it. No server is needed; an internet connection is needed for the Tailwind styles.

## Student tasks

1. Rename the existing operation label to **First operation**. After the second number, add a **Second operation** selector (`op2`) with `+`, `-`, `*`, and `/`, followed by a **Third number** input (`num3`). Give every control a matching label.
2. Make all three number inputs required and add `step="any"` so decimals are accepted.
3. Read the third number and second operation in the submit handler.
4. Move the operation switch into a reusable `calculate(n1, operation, n2)` function that calls the existing arithmetic functions.
5. Nest the calls: `const result = calculate(calculate(num1, op, num2), op2, num3);`. The inner call calculates the first two numbers, and the outer call uses that result with the third number. This activity uses sequential steps, so `2 + 3 * 4` gives `(2 + 3) * 4 = 20`.
6. Display the grouped expression and final answer using `textContent`, without reloading the page.

## Check your work

| Input            | Expected output         |
| ---------------- | ----------------------- |
| `5 + 3 + 2`      | `(5 + 3) + 2 = 10`      |
| `2 + 3 * 4`      | `(2 + 3) * 4 = 20`      |
| `20 - 5 / 3`     | `(20 - 5) / 3 = 5`      |
| `12 / 3 - 2`     | `(12 / 3) - 2 = 2`      |
| `1.5 + 2.5 * -2` | `(1.5 + 2.5) * -2 = -8` |
| `0 + 0 + 0`      | `(0 + 0) + 0 = 0`       |

Also check that empty fields prevent submission. Use nonzero divisors when trying the nested calculations; this simple version does not stop an error message from being passed into the next operation.

**Done when:** All checks pass and the student can explain how the first result becomes an input to the second operation.
