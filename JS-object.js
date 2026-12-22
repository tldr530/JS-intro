// 01

// const student = {
//   name: "Bold",
//   age: 36,
//   isActive: true,
// };

// console.log(student.name);

// 02

// const product = { name: "Laptop", price: 2500000, brand: "Lenovo" };

// console.log(product.price);

// 03

// const phone = { model: "Galaxy", price: 900000, stock: 12 };

// phone.color = "black";
// phone.price = 900000;
// delete phone.stock;

// console.log(phone);

// 04

// const student = { name: "Bold", grades: [90, 75, 88] };

// console.log(student.grades[0]);
// console.log(student.grades[2]);
// console.log(student.grades.length);

// 05

// const order = {
//   id: 1001,
//   customer: { name: "Saraa", city: "Ulaanbaatar" },
//   items: [
//     { name: "Pen", qty: 2 },
//     { name: "Book", qty: 1 },
//   ],
// };

// console.log(order.customer.city, order.items[1].name);

// 06

// const user = { name: "Tuya", age: 16 };

// if (user.age >= 18) {
//   console.log("Adult");
// } else {
//   console.log("Minor");
// }

// 07

// const cartItem = { name: "Shoes", price: 3000, qty: 2 };
// let total = cartItem.price * cartItem.qty;

// if (total > 5000) {
//     total = total - (total * 0.1);
//     console.log(total);    
// } else {
//     console.log(total);    
// }

// 08

// const account = { username: "bat01", role: "editor" };

// switch (account.role) {
//     case "admin":
//         console.log("Full access");
//         break;
//     case "editor":
//         console.log("Can edit");
//         break;
//     case "viewer":
//         console.log("Read only");
//         break;
//     default:
//         console.log("Unknown role");
// }

// 09

const person = { firstName: "Temuulen", lastName: "Batbayar" }; 

let fullName = `${person.firstName} ${person.lastName}`

console.log(fullName.toUpperCase());
console.log(fullName.length);
