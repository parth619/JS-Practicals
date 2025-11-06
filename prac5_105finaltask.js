const readline = require("readline-sync");

let cart = [];
let n = readline.questionInt("Enter number of items in the cart: ");
for (let i = 0; i < n; i++) {
  let id = i + 1;
  let name = readline.question(`Enter name of item ${id}: `);
  let price = parseFloat(readline.question(`Enter price of ${name}: `));

  let qty = readline.questionInt(`Enter quantity of ${name}: `);
  let category = readline.question(`Enter category of ${name}: `);
  cart.push({ id, name, price, qty, category });
}
let itemTotals = cart.map(item => item.price * item.qty);
let discountedItemTotals = cart.map(item => {
  let subtotal = item.price * item.qty;
  if (item.qty >= 3) {
    subtotal = subtotal - (subtotal * 0.05);
  }
  return subtotal;
});
let stationeryItems = cart.filter(item => item.category.toLowerCase() === "stationery");
let stationeryTotal = stationeryItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

let stationeryDiscount = 0;
if (stationeryTotal > 200) {
  stationeryDiscount = stationeryTotal * 0.10;
}

let subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

let totalAfterItemDiscounts = discountedItemTotals.reduce((sum, val) => sum + val, 0);
let itemDiscounts = subtotal - totalAfterItemDiscounts;
let finalTotal = totalAfterItemDiscounts - stationeryDiscount;


cart.forEach(item => {
  let subtotal = item.price * item.qty;
  if (item.qty >= 3) {
    console.log(`Item: ${item.name} (x${item.qty}) = ${subtotal}`);
  } else {
    console.log(`Item: ${item.name} (x${item.qty}) = ${subtotal}`);
  }
});


console.log("Subtotal:", subtotal.toFixed(2));
console.log("Item Discounts:", itemDiscounts.toFixed(2));
console.log("Stationery Discount:", stationeryDiscount.toFixed(2));
console.log("Final Total:", finalTotal.toFixed(2));
