// code here, goodluck!!

"use strict";

const prompt = require("prompt-sync")();

// Valid operators
const operators = ["+", "-", "*", "/", "%", "**"];

// Function to get valid number input
function getValidNumberInput(promptMessage) {
  let input;
  do {
    input = prompt(promptMessage);
    if (input === null) return null; // Jika user cancel
  } while (isNaN(Number(input)) || input.trim() === "");
  return Number(input);
}

// Function to get valid operator input
function getValidOperatorInput(promptMessage) {
  let input;
  do {
    input = prompt(promptMessage).trim();
    if (input === null) return null;
  } while (!operators.includes(input));
  return input;
}

// Basic arithmetic functions
function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}
function divide(a, b) {
  return b === 0 ? "Error: Division by zero!" : a / b;
}
function modulo(a, b) {
  return a % b;
}
function power(a, b) {
  return a ** b;
}

// Function to analyze result
function analyzeResult(result) {
  console.log(`✅ Result: ${result}`);

  if (typeof result === "number") {
    const isPositive = result > 0;
    const isNegative = result < 0;
    const isZero = result === 0;
    const isInteger = Number.isInteger(result);
    const isEven = result % 2 === 0;

    console.log(`📊 Type: Number`);
    console.log(
      `   - Sign: ${isPositive ? "Positive" : isNegative ? "Negative" : "Zero"}`
    );
    console.log(`   - Format: ${isInteger ? "Integer" : "Float"}`);
    console.log(`   - Parity: ${isEven ? "Even" : "Odd"}`);

    // Contoh penggunaan && dan ||
    if (isPositive && isEven) {
      console.log("   - Bonus: Positive and Even!");
    } else if (isNegative || isZero) {
      console.log("   - Bonus: Negative or Zero!");
    }
  } else if (typeof result === "string") {
    console.log(`❌ Error: ${result}`);
  } else {
    console.log(
      `⚠️ Result is undefined or null, something went wrong!` ?? "Unknown error"
    );
  }
}

// Main calculator logic
function main() {
  console.log("🎉 Welcome to Basic Calculator!");
  console.log("📌 Input two numbers and an operator (+, -, *, /, %, **)");

  while (true) {
    const num1 = getValidNumberInput("Enter first number: ");
    if (num1 === null) break;

    const num2 = getValidNumberInput("Enter second number: ");
    if (num2 === null) break;

    const operator = getValidOperatorInput(
      "Enter operator (+, -, *, /, %, **): "
    );
    if (operator === null) break;

    let result;
    switch (operator) {
      case "+":
        result = add(num1, num2);
        break;
      case "-":
        result = subtract(num1, num2);
        break;
      case "*":
        result = multiply(num1, num2);
        break;
      case "/":
        result = divide(num1, num2);
        break;
      case "%":
        result = modulo(num1, num2);
        break;
      case "**":
        result = power(num1, num2);
        break;
      default:
        result = "Invalid operator!";
    }

    // Analisis hasil
    analyzeResult(result);

    const continueCalc = prompt(
      "Do you want to calculate again? (yes/no): "
    ).toLowerCase();
    if (continueCalc === "no") {
      console.log("👋 Goodbye!");
      break;
    }
  }
}

// Run the program
main();
