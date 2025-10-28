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

// console.log(formatFullName("Jackson", "Jacque"));

//Using ternary operator

function formatFullName(firstName, lastName) {
  return firstName === "" || lastName === ""
    ? "invalid name input"
    : `${lastName}, ${firstName}`;
}

// console.log(formatFullName("Jackson", "Jacque"));

// Task 2: Mathematical Operations with Multiple Parameters

// Write a function called calculateTotalCost that takes three parameters: price, quantity, and taxRate.

// The function should calculate the total cost of items, including tax. Use the formula: totalCost = (price * quantity) * (1 + taxRate).

// Ensure that price, quantity, and taxRate are all valid numbers. If any are invalid, return a string: “Invalid input.”

function calculateTotalCost(price, quantity, taxRate) {
  let totalCost = price * quantity * (1 + taxRate);

  if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
    return "Invalid input";
  }

  return totalCost.toFixed(2);
}

// console.log(calculateTotalCost(10, 2, 0.07))

// Task 3: Functions with Conditional Logic

// Write a function called checkEligibility that takes two parameters: age and isEmployed. The function should check if a person is eligible for a program based on the following rules:

// If the person is over 18 and employed, they are eligible.

// If the person is over 18 but unemployed, they are conditionally eligible.

// If the person is 18 or younger, they are not eligible.

// Return an appropriate string message for each scenario

function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed === "employed") {
    return "You are eligible";
  } else if (age > 18 && isEmployed === "unemployed") {
    return "You are conditionally eligible";
  } else if (age <= 18) {
    return "Sorry, You are NOT eligible";
  }
}

// console.log(checkEligibility(19, "employed"))

// Task 4: Refactoring for Reusability

// Refactor the calculateTotalCost function from Task 2 to include an optional discount parameter. If the discount is provided, the function should subtract the discount from the total cost before applying tax.

// If no discount is provided, calculate the total cost as before.

function calculateTotalCost(price, quantity, discount, taxRate) {
  let totalCost = (price - discount) * quantity * (1 + taxRate);

  if (isNaN(price) || isNaN(quantity)  || isNaN(taxRate) || isNaN(discount)) {
    return "Invalid input";
  }

  return totalCost.toFixed(2);
}

console.log(calculateTotalCost(200,  1, 100, 0.07));
