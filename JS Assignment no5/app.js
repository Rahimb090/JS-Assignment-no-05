// Q1
var arr = [0,0,0]
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])



// Q2
let matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

console.log(matrix);

// Q3

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Q4
let number = +prompt("Enter table number:");
let length = +prompt("Enter table length:");

for (let i = 1; i <= length; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}


// Q5
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Q6
// A

let counting = "";
for (let i = 1; i <= 15; i++) {
    counting += i + ", ";
}
console.log("Counting:", counting);

// B

let reverse = "";
for (let i = 10; i >= 1; i--) {
    reverse += i + ", ";
}
console.log("Reverse counting:", reverse);

// C

let even = "";
for (let i = 0; i <= 20; i += 2) {
    even += i + ", ";
}
console.log("Even:", even);

// D

let odd = "";
for (let i = 1; i <= 19; i += 2) {
    odd += i + ", ";
}
console.log("Odd:", odd);

// E

 let series = "";
for (let i = 2; i <= 20; i += 2) {
    series += i + "k, ";
}
console.log("Series:", series);

// Q7
let A = ["cake", "apple pie", "cookie", "chips", "patties"];

let userInput = prompt("Welcome! What do you want to order?").toLowerCase();

let found = false;

for (let i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === userInput) {
        found = true;
        console.log(userInput + " is available at index " + i + " in our bakery.");
        break;
    }
}

if (!found) {
    console.log("We are sorry, " + userInput + " is not available in our bakery.");
}


// Q8

let a = [24, 53, 78, 91, 12];

let largest = a[0];

for (let i = 1; i < A.length; i++) {
    if (a[i] > largest) {
        largest = a[i];
    }
}

console.log("The largest number is:", 91);

// Q9
let b = [24, 53, 78, 91, 12];

let smallest = b[0];

for (let i = 1; i < A.length; i++) {
    if (b[i] < smallest) {
        smallest = b[i];
    }
}

console.log("The smallest number is:",12 );


// Q10

for (let i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}

