// 01

// let colors = ["Улаан", "Ногоон", "Цэнхэр"];

// for (const color of colors) {
//   console.log(color);
// }

// 02

// let nums = [4, 7, 10, 3];
// let sum = 0;

// for (let num of nums) {
//   sum += num;
// }
// console.log(sum);

// 03

// let ages = [12, 18, 25, 15, 30];

// for (let age of ages) {
//   if (age >= 18) {
//     console.log(age);
//   }
// }

// 04

// let words = ["муур", "нохой", "морь"];

// for (word of words) {
//   console.log(word.toUpperCase());
// }

// 05

// let book = { title: "JavaScript сурах", pages: 250, year: 2024 };

// for (const key in book) {
//   console.log(key + ":", book[key]);
// }

// 06

// let scores = { math: 90, english: 75, history: 85 };
// let total = 0;

// for (const key in scores) {
//   total += scores[key];
// }

// console.log(total);

// 07

// let scores = { math: 90, english: 75, history: 85 };

// for (const key in scores) {
//   if (scores[key] >= 80) {
//     console.log(key);
//   }
// }

// 08

// let book = { title: "JavaScript сурах", pages: 250, year: 2024 };

// let count = 0;

// for (const key in book) {
//   count += 1;
// }

// console.log(count);

// 09

// products = [
//   { name: "Дэвтэр", price: 2500 },
//   { name: "Бал", price: 800 },
//   { name: "Харандаа", price: 500 },
// ];

// for (product of products) {
//   name = product.name;
//   price = product.price;
//   console.log(name + " - " + price + "₮");
// }

// 10

products = [
  { name: "Дэвтэр", price: 2500 },
  { name: "Бал", price: 800 },
  { name: "Харандаа", price: 500 },
];

for (product of products) {
  for (key in product) {
    console.log(key + ": " + product[key]);
  }
}
