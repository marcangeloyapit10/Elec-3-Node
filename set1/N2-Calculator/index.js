
const operations = require("./operations");
const formatResult = require("./formatter");

// Built-in Node.js module
const os = require("os");

// Read command-line arguments
const operation = process.argv[2];
const inputNumbers = process.argv.slice(3);

// Convert inputs into numbers
const numbers = inputNumbers.map(Number);

// Display computer information
console.log("===== MODULAR CALCULATOR =====");
console.log("Operating System:", os.platform());

// Check if operation exists
if (!operations[operation]) {
    console.log("Error: Unknown operation!");
    console.log("Available: add, subtract, multiply, divide, average");
    process.exitCode = 1;
} else if (
    numbers.length === 0 ||
    numbers.some(num => !Number.isFinite(num))
) {
    console.log("Error: Please provide valid numbers.");
    process.exitCode = 1;
} else {
    try {
        let result;

        if (operation === "average") {
            result = operations.average(numbers);
        } else {
            if (numbers.length !== 2) {
                throw new Error("This operation requires exactly two numbers.");
            }

            result = operations[operation](numbers[0], numbers[1]);
        }

        console.log(formatResult(operation, numbers, result));

    } catch (error) {
        console.log("Error:", error.message);
        process.exitCode = 1;
    }
}
