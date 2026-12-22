// 01

// const friuts = ["Apple", "Banana", "Orange"];
// console.log(friuts);

// 02

// let colors = ["Улаан", "Ногоон", "Цэнхэр"];
// console.log(colors[0]);

// 03

// let students = ["Бат", "Ану", "Сараа"];
// console.log(students[1]);

// 04

// animals = ["Нохой", "Муур", "Туулай", "Морь"];
// console.log(animals.length);

// 05

// let numbers = [10, 20, 30, 40, 50];
// console.log(numbers[numbers.length - 1]);

// 06

// fruits = ["Алим", "Банана", "Жүрж"];
// fruits.splice(1, 1, "Усан үзэм");
// console.log(fruits);

// 07

// let books = ["Математик", "Англи хэл"];
// books.push("Программчлал");

// console.log(books);

// 08

// let items = ["Дэвтэр", "Бал", "Баллуур"];
// removedItem = items.pop();

// console.log(items);
// console.log(removedItem);

// 09

// let queue = ["Бат", "Ану"];
// console.log(queue.unshift("Болд"));

// 10

// let queue = ["Болд", "Бат", "Ану"];
// let firstPerson = queue.shift();

// console.log(queue);
// console.log(firstPerson);

// -------MEDIUM--------

// 01

// let numbers = [15, 25, 10];
// total = numbers[0] + numbers[1] + numbers[2];

// console.log(total);

// 02

// let scores = [80, 90, 100];
// average = (scores[0] + scores[1] + scores[2]) / scores.length;

// console.log(average);

// 03

//  let names = ["Бат", "Ану"];
// let temp = names.pop(names[1]); // string
// console.log(temp);
// console.log(names);

// names = names.push("aaaaa");

// console.log(names);

//  let temp = [];
// temp[0] = names[1];
// console.log(temp);

// temp[1] = names[1];

// console.log(temp);
// console.log(names);

// 04

// let fruits = ["Алим", "Банана", "Жүрж"];

// if (fruits.includes("Банана")) {
//   console.log("Банана байна");
// } else {
//   console.log("Банана алга");
// }

// 05

// let students = ["Бат", "Ану", "Болд", "Сараа"];
// console.log(students.indexOf("Болд"));

// 06

// let card = [];

// if (card.includes(card[0])) {
//   console.log("Сагсанд бараа байна");
// } else {
//   console.log("Сагс хоосон");
// }

// 07

// let students = ["Бат", "Ану"];
// let newStudent = "Сараа";

// if (students.includes(newStudent)) {
//   console.log("Энэ нэр бүртгэлтэй байна");
//   console.log(students);
// } else {
//   students.push(newStudent);
//   console.log(students);
// }

// 08

// let groupA = ["Бат", "Ану"];
// let groupB = ["Болд", "Сараа"];

// allStudents = groupA.concat(groupB);

// console.log(allStudents);

// 09

// let numbers = [10, 20, 30, 40, 50];
// sliced = numbers.slice(1, 4);

// console.log(sliced);

// 10

// let colors = ["Улаан", "Ногоон", "Цэнхэр", "Шар"];
// colors.splice(1, 1); // Nogoon
// // console.log();
// console.log(colors);

// ----------------HARD-----------------

// 01

// let original = ["Бат", "Ану", "Болд"];
// let copy = [...original];

// copy.splice(0, 1, "Сараа");

// console.log(original);
// console.log(copy);

// 02

// let days = ["Даваа", "Лхагва"];

// days.splice(1, 0, "Мягмар");

// console.log(days);  

// 03

// let words = ["Би", "JavaScript", "сурч", "байна."];

// console.log(words.join(" "));

// 04

// let queue = ["Бат", "Ану"];
// served = queue.shift(0, 1);

// console.log(served);

// queue.push("Болд", "Сараа")
// queue.unshift("Тэмүүлэн")

// console.log(queue);

// 05

// let scores = [72, 95, 88, 61];

// let max = Math.max(...scores);
// console.log(max);

// let min = Math.min(...scores);
// console.log(min);

// console.log(max - min);

// 06

// let numbers = [1, 2, 3, 4, 5];
// a = numbers.pop(), numbers.unshift(a);

// console.log(numbers);

// 07

// let names = ["Бат", "Ану", "Болд"];

// anu = names.indexOf("Ану");

// // console.log(anu);

// if (anu === 1) {
//     names.splice(1, 1, "Сараа");
//     console.log(names);
// } else {
//     console.log("Олдсонгүй");
// } 

// 08

// let scores = [78, 85, 92, 64];
// let average = (scores[0] + scores[1] + scores[2] + scores[3])/scores.length

// average = average.toFixed(1)
// console.log(average);

// if (average >= 80) {
//     console.log("Тэнцсэн");    
// } else {
//     console.log("Тэнцээгүй");    
// }

// 09

// let a = ["Алим", "Банана"];
// let b = ["Банана", "Жүрж"];

// all = [...a];
// // console.log(all);

// // console.log(b.includes(all[0]));

// if (all.includes(b[0]) == false) {
//     all.push(b[0])
// } else if (all.includes(b[1]) == false) {
//     all.push(b[1])
// } 

// console.log(all);

// 10

// let arr = [3, 8, 1, 9, 4];

// divide = Math.floor(arr.length / 2);
// // console.log(divide);
// console.log(arr.slice(0, divide));
// if (arr.length % 2 === 1){
//     console.log(arr.slice(divide, divide + 1));
// }
// console.log(arr.slice(arr.length - divide));
