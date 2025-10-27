// Task 1: Flexible String Manipulation with Functions

// Create a function called formatFullName that takes two parameters: firstName and lastName. The function should return the full name in the format lastName, firstName.

// Format the firstName and lastName so that the first letter of each is always capatilized.

// Add a condition that checks if either the first or last name is missing. If so, return a string saying “Invalid name input.”

function formatFullName(firstName, lastName) {
  if (firstName === "" || lastName === "") {
    return "Invalid name input";
  } else {
    return `${lastName}, ${firstName}`;
  }
}

// console.log(formatFullName("jackson", "jacque"));


// Task 2: Mathematical Operations with Multiple Parameters

// Write a function called calculateTotalCost that takes three parameters: price, quantity, and taxRate.

// The function should calculate the total cost of items, including tax. Use the formula: totalCost = (price * quantity) * (1 + taxRate).

// Ensure that price, quantity, and taxRate are all valid numbers. If any are invalid, return a string: “Invalid input.”

function calculateTotalCost (price, quantity, taxRate) {

    let totalCost = (price * quantity) * (1 + taxRate);

    if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
        return "Invalid input"
    } else {
        return totalCost;
    }
   

} 

console.log(calculateTotalCost(10, 2, 0.07))

