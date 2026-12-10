// Variables

let name = "Vaishnavi";
let age = 21;

console.log(name);
console.log(age);

var marks = 90;
const college = "Saraswati College";

console.log(marks);
console.log(college);

let a = 10;
let b = 20;

console.log(a + b); 
console.log(a - b); 

let city = "MUMBAI";

// Uppercase
console.log(city.toUpperCase());

// Lowercase
console.log(city.toLowerCase());

// Length
console.log(city.length);

// Trim
let city2 = "   Mumbai   ";
console.log(city2.trim());

// Trim Start
console.log(city2.trimStart());

// Trim End
console.log(city2.trimEnd());

// Character at index
console.log(city.charAt(0));

// Slice
console.log(city.slice(3, 5));
console.log(city.slice(-5));

// Starts With
console.log(city.startsWith("MU"));

// Ends With
console.log(city.endsWith("BAI"));

// Includes
console.log(city.includes("MBA"));

// Index Of
console.log(city.indexOf("M"));

// Replace
console.log(city.replace("MUMBAI", "NAVI MUMBAI"));

// Substring
console.log(city.substring(0, 3));


// Create Array

let cities = ["Mumbai", "Pune", "Nashik", "Goa", "Thane"];

// Display Array
console.log(cities);

// Push
cities.push("Nagpur");
console.log(cities);

// Pop 
cities.pop();
console.log(cities);

// Index 
console.log(cities.indexOf("Goa"));

// Includes
console.log(cities.includes("Goa"));

// Length
console.log(cities.length);


// Simple Function

function greet() {
    console.log("Hello Vaishnavi");
}

greet();

