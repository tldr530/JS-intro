// 01;

// let number = -8;

// if (number >= 0) {
//   console.log("Эерэг");
// } else {
//   console.log("Сөрөг");
// }

// 02;

// let age = 15;

// if (age >= 18) {
//   console.log("Насанд хүрсэн");
// } else if (age >= 13) {
//   console.log("Өсвөр нас");
// } else if (age >= 0) {
//   console.log("Хүүхэд");
// } else {
//   console.log("Буруу нас");
// }

// 03;

// let score = 85;

// if (score >= 100) {
//   console.log("Invalid");
// } else if (score >= 90) {
//   console.log("A");
// } else if (score >= 80) {
//   console.log("B");
// } else if (score >= 70) {
//   console.log("C");
// } else if (score >= 60) {
//   console.log("D");
// } else if (score >= 0) {
//   console.log("F");
// } else {
//   console.log("Invalid");
// }

// 04;

// let temperature = 25;

// if (temperature > 20) {
//   console.log("Дулаан");
// } else if (temperature >= 0) {
//   console.log("Сэрүүн");
// } else {
//   console.log("Хүйтэн");
// }

// 05;

// const a = 12;
// const b = 12;

// if (a > b) {
//   console.log("Эхний тоо их");
// } else if (b > a) {
//   console.log("Хоёр дахь тоо их");
// } else {
//   console.log("Тэнцүү");
// }

// 06;

// let total = 150000;
// let totalPrice;

// if (total >= 200000) {
//   totalPrice = total - total * 0.2;
//   console.log(totalPrice);
// } else if (total >= 100000) {
//   totalPrice = total - total * 0.1;
//   console.log(totalPrice);
// } else {
//   console.log(total);
// }

// 07;

// let battery = -10;

// if (battery < 0 || battery >= 100) {
//   console.log("Буруу утга");
// } else if (battery === 100) {
//   console.log("Бүрэн цэнэгтэй");
// } else if (battery === 0) {
//   console.log("Унтарсан");
// } else if (battery >= 20) {
//   console.log("Цэнэг хэвийн");
// } else {
//   console.log("Цэнэг бага");
// }

// 08;

// let color = "ногоон";

// if (color === "улаан") {
//   console.log("Зогс");
// } else if (color === "шар") {
//   console.log("Хүлээ");
// } else if (color === "ногоон") {
//   console.log("Яв");
// } else {
//   console.log("Буруу өнгө");
// }

// 09;

// let distance = 7;

// if (distance > 0 && distance <= 3) {
//   console.log("3000");
// } else if (distance > 3 && distance <= 10) {
//   console.log("5000");
// } else if (distance > 10) {
//   console.log("8000");
// } else {
//   console.log("Буруу зай");
// }

// 10

// let secret = 7;
// let guess = 5;

// if (secret > guess) {
//   console.log("Илүү их тоо сонгоорой");
// } else if (secret < guess) {
//   console.log("Илүү бага тоо сонгоорой");
// } else {
//   console.log("Зөв таалаа");
// }

// 11

// let number = 10;

// let check = number % 5;

// if (check === 0) {
//   console.log("Yes");
// } else {
//   console.log("No");
// }

// 12

// let number = 100;

// let check = number % 2;

// if (check === 0) {
//   console.log("Even");
// } else {
//   console.log("Odd");
// }

// 13

// const number = 15;

// let a = number % 3;
// let b = number % 5;

// if (a === 0 && b === 0) {
//   console.log("FizzBuzz");
// } else if (a === 0 && b != 0) {
//   console.log("Fizz");
// } else if (a != 0 && b === 0) {
//   console.log("Buzz");
// } else {
//   console.log(number);
// }

// 14

// let number = 105;

// if (number > 100) {
//   number = 100;
//   console.log(number);
// } else {
//   console.log(number);
// }

// 15

// let number = -100;

// if (number < 0) {
//   number = number * -1;
//   console.log(number);
// } else {
//   console.log(number);
// }

// 16

// let lastDigit = 9;

// if (lastDigit === 1 || lastDigit === 6) {
//   console.log("Даваа");
// } else if (lastDigit === 2 || lastDigit === 7) {
//   console.log("Мягмар");
// } else if (lastDigit === 3 || lastDigit === 8) {
//   console.log("Лхагва");
// } else if (lastDigit === 4 || lastDigit === 9) {
//   console.log("Пүрэв");
// } else if (lastDigit === 5 || lastDigit === 0) {
//   console.log("Баасан");
// }

// 17;

// let day = 7;

// if (day === 1) {
//   console.log("Monday");
// } else if (day === 2) {
//   console.log("Tuesday");
// } else if (day === 3) {
//   console.log("Wednesday");
// } else if (day === 4) {
//   console.log("Thursday");
// } else if (day === 5) {
//   console.log("Friday");
// } else if (day === 6) {
//   console.log("Saturday");
// } else if (day === 7) {
//   console.log("Sunday");
// } else {
//   console.log("Invalid");
// }

// 18

// let a = 56;
// let b = 45;
// let c = 34;

// if (a < 0 || b < 0 || c < 0) {
//   console.log("Invalid");
// } else if (a + b > c && a + c > b && b + c > a) {
//   console.log("YES");
// } else {
//   ("NO");
// }

// 19

// let year = 2028;
// const olympYear = 1896;

// let check = (year - olympYear) % 4;

// if (check === 0) {
//   console.log("Зуны олимпийн жил");
// } else {
//   console.log("Зуны олимпийн жил биш");
// }

// 20

// const year = 1995;

// let check;

// if (year >= 1924 && year <= 1992) {
//   check = (year - 1924) % 4;
//   if (check === 0) {
//     console.log("Өвлийн олимпийн жил");
//   } else {
//     console.log("Өвлийн олимпийн жил биш");
//   }
// } else if (year >= 1994) {
//   check = (year - 1994) % 4;
//   if (check === 0) {
//     console.log("Өвлийн олимпийн жил");
//   } else {
//     console.log("Өвлийн олимпийн жил биш");
//   }
// } else {
//   console.log("Өвлийн олимпийн жил биш");
// }

// 21

// let month = 5;

// switch (month) {
//   case 12:
//   case 1:
//   case 2:
//     console.log("Өвөл");
//     break;
//   case 3:
//   case 4:
//   case 5:
//     console.log("Хавар");
//     break;
//   case 6:
//   case 7:
//   case 8:
//     console.log("Зун");
//     break;
//   case 9:
//   case 10:
//   case 11:
//     console.log("Намар");
//     break;
//   default:
//     console.log("Буруу сарын дугаар");
// }

// 22

// let fuelType = "92";
// let liters = 10;
// let totalPrice;

// switch (fuelType) {
//   case "92":
//     totalPrice = liters * 5500;
//     console.log("Нийт үнэ:", totalPrice + "₮");
//     break;
//   case "95":
//     totalPrice = liters * 7000;
//     console.log("Нийт үнэ:", totalPrice + "₮");
//     break;
//   case "D":
//     totalPrice = liters * 6000;
//     console.log("Нийт үнэ:", totalPrice + "₮");
//     break;
//   default:
//     console.log("Шатахууны төрөл буруу");
// }

// 23

// let a = 9;
// let b = 6;
// let c = 2;

// if (a > b && b > c) {
//   console.log("true");
// } else {
//   console.log("false");
// }

// 24

// let a = 9;
// let b = 9;
// let c = 9;

// if (a === b && b === c) {
//   console.log("true");
// } else {
//   console.log("false");
// }

// 25

// let a = 0;
// let b = 0;
// let c = 0;

// if (a === 0 && b === 0 && c === 0) {
//   console.log("true");
// } else {
//   console.log("false");
// }

// 26

// let a = 2;
// let b = 4;
// let c = 8;

// if (a % 2 == 0 && b % 2 == 0 && c % 2 == 0) {
//     console.log("true");    
// } else {console.log("false");
// }

// 27

// let a = -3;
// let b = 1;
// let c = 7;

// if (a < 0 || b < 0 || c < 0) {
//     console.log("True");    
// } else {
//     console.log("False");    
// }

// 28

// let number = 72;
// let a = number % 10;
// // console.log(a);

// let b = Math.floor(number / 10);
// // console.log(b);

// console.log(a*10 + b);

// 29

// let number = 23;

// let a = number % 10;
// console.log(a);

// let b = Math.floor(number / 10);
// console.log(b);

// console.log(a*b);

// 30

// let year = 2026;

// if (year % 400 == 0) {
//     console.log("Өндөр жил");    
// } else if (year % 4 == 0 && year % 100 != 0) {
//     console.log("Өндөр жил");    
// } else {
//     console.log("Өндөр жил биш");    
// }

// 31

// let elapsed = Date.now();

// console.log(elapsed);

// 32

// let a = 9;
// let b = 4;
// let c = 7;

// ab = a - b;
// ac = a - c;

// ba = b - a;
// bc = b - c;

// if (ab < 0 && ac < 0){
//     console.log(a);    
// } else if (ba < 0 && bc < 0){
//     console.log(b);    
// } else {console.log(c);
// }

// -----mathfloor

// let a = 9;
// let b = 4;
// let c = 7;

// console.log(Math.min(a, b, c));

// 33

let a = 8;
let b = 3;
let c = 5;

result = Math.max(a, b, c) - Math.min(a, b, c)

console.log(result);
