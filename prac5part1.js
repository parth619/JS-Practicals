// let numbers = [2, 4, 6, 8, 10];
// console.log("Original Array:", numbers);

// // Step 2: Add a new number using push()
// numbers.push(12);
// console.log("After push(12):", numbers);

// // Step 3: Remove the last number using pop()
// numbers.pop();
// console.log("After pop():", numbers);

// // Step 4: Print the length of the array
// console.log("Array length:", numbers.length);

// // Step 5: Use map() to get squares of numbers
// let squares = numbers.map(num => num * num);
// console.log("Squares:", squares);


// //OBJECTS:

// // Step 1: Create an array of objects
// let products = [
//   { id: 1, name: "Pen", price: 20, category: "stationery" },
//   { id: 2, name: "Mug", price: 150, category: "kitchen" },
//   { id: 3, name: "Notebook", price: 80, category: "stationery" },
//   { id: 4, name: "Marker", price: 50, category: "stationery" }
// ];

// // Step 2: Use map() to get all product names
// let productNames = products.map(item => item.name);
// console.log("Product Names:", productNames);

// // Step 3: Use filter() to get only stationery products
// let stationeryItems = products.filter(item => item.category === "stationery");
// console.log("Stationery Items:", stationeryItems);

// // Step 4: Use reduce() to calculate total price
// let totalPrice = products.reduce((sum, item) => sum + item.price, 0);
// console.log("Total Price of Products:", totalPrice);

// // Step 5: Use forEach() to print product details
// console.log("Product List:");
// products.forEach(item => {
//   console.log(`${item.name} - ${item.category} - $${item.price}`);
// });




// let Student_ages = [12,24, 16, 18, 10];
// console.log("Original Array:", Student_ages);


// Student_ages.push(19);
// console.log("After push:", Student_ages);


// Student_ages.pop();
// console.log("After pop:", Student_ages);


// console.log("Array length:", Student_ages.length);


// let studentAgeCubes = Student_ages.map(num => num * num * num);
// console.log("Student Age Cubes:", studentAgeCubes);





let students = [
  { id: 1, name: "Parth", marks: 75 },
  { id: 2, name: "Aditi", marks: 45 },
  { id: 3, name: "Rohan", marks: 60 },
  { id: 4, name: "Meera", marks: 90 },
  { id: 5, name: "Aman", marks: 30 }
];

let names = students.map(student => student.name);
console.log("Student Names:", names);

let passedStudents = students.filter(student => student.marks > 50);
console.log("Students with marks > 50:", passedStudents);

let totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
let averageMarks = totalMarks / students.length;
console.log("Average Marks:", averageMarks);

console.log("Report:");
students.forEach(student => {
  console.log(`${student.id} - ${student.name} - ${student.marks}`);
});



