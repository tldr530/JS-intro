// 01

// let laptop = {brand: "Lenovo", ram: "16", storage: "512"};

// console.log(Object.keys(laptop));

// 02

// let weather = {city: "Дархан", temperature: 12, isSunny: true};

// console.log(Object.values(weather));

// 03

// let phone = {brand: "Samsung", model: "Galaxy", storage: 256, color: "Black"};
// console.log(Object.keys(phone).length);

// 04

// let settings = {};
// count = Object.keys(settings).length;
// // console.log(count);

// if (count > 0) {
//     console.log("Тохиргоо оруулсан");    
// } else {console.log("Тохиргоо оруулаагүй");}

// 05

// let sizes = ["S", "M", "L"];

// console.log(sizes.indexOf("XL"));

// 06

// let steps = ["Эхлэл", "Дунд", "Төгсгөл"];

// console.log(steps.reverse());

// 07

// let tag = "спорт,хөгжим,аялал";

// console.log(tag.split(","));

// 08

// let playlist = {name: "Өглөө", songs: ["Нар", "Салхи", "Бороо"]}

// console.log(`${playlist.name} нэртэй жагсаалтад ${playlist.songs.length} дуу байна. Хоёр дахь дуу нь ${playlist.songs[1]}.`);

// 09

// let pets = [{name: "Банхар", type: "Нохой"}, {name: "Мими", type: "Муур"}]

// console.log(`Нэр: ${pets[1].name}, төрөл: ${pets[1].type}`);

// 10

// let classroom = {name: "10A", teacher: {name: "Оюун", subject: "Математик"}};

// console.log(`${classroom.name} ангийн багш ${classroom.teacher.name}. Заадаг хичээл: ${classroom.teacher.subject}.`);

// 11

// let store = {branches: [{name: "Төв", hours: ["09:00", "18:00"]}, {name: "Баруун",hours: ["10:00", "20:00"]}]};

// // console.log(store.branches[1].name);
// // console.log(store.branches[1].hours[1]);

// console.log(`${store.branches[1].name} салбар ${store.branches[1].hours[1]} цагт хаана.`);

// 12

// let user = {
//     email: "anu@example.com", password: "pass123", isBlocked: false
// };

// let enteredEmail = "anu@example.com";
// let enteredPassword = "pass123";

// if (enteredEmail === user.email && enteredPassword === user.password && user.isBlocked === false) {
//     console.log("Амжилттай нэвтэрлээ");    
// } else if (enteredEmail === user.email && enteredPassword === user.password && user.isBlocked === true) {
//     console.log("Хандах эрх хаагдсан");
// } else {
//     console.log("И-мэйл эсвэл нууц үг буруу");    
// }

// 13

// let user = {role: "editor", isActive: true}

// if (user.isActive === false) {
//     console.log("Эрх идэвхгүй");    
// } else if (user.isActive === true && user.role === "admin") {
//     console.log("Бүх мэдээллийг удирдана");
// } else if (user.isActive === true && user.role === "editor") {
//     console.log("Мэдээлэл засна");
// } else {
//     console.log("Зөвхөн мэдээлэл үзнэ");
// }

// 14

// let visitor = {
//     age: 16,
//     isStudent: true
// };

// let price = 12000;

// if (visitor.age < 12) {
//     visitor.ticketPrice = price - price * 0.5;
// }
// else if (visitor.age >= 12 && visitor.isStudent === true) {
//     visitor.ticketPrice = price - price * 0.25;
// }
// else {
//     visitor.ticketPrice = price;
// }

// console.log(visitor.ticketPrice);

// 15

// let order = {
//     subtotal: 80000,
//     coupon: "SAVE10",
//     couponUsed: false
// };

// if (order.couponUsed === true) {
//     console.log("Купон ашиглагдсан");
// }
// else if (order.couponUsed === false && order.coupon === "SAVE10" && order.subtotal >= 50000) {
//     order.subtotal = order.subtotal - order.subtotal * 0.1;
//     order.couponUsed = true;
//     console.log(`Төлөх дүн ${order.subtotal}, couponUsed нь ${order.couponUsed}`);
// }
// else {
//     console.log("Купон хэрэглэх боломжгүй");
// }

// 16

// let member = {
//     name: "Номин",
//     borrowedBooks: ["Атлас", "Нууц арал"],
//     hasOverdue: false
// };

// if (member.hasOverdue === true) {
//     console.log("Хугацаа хэтэрсэн номтой бол дахин ном зээлүүлэхгүй");
// }
// else if (member.hasOverdue === false, member.borrowedBooks.length < 3) {
//     member.borrowedBooks.push("Оддын тухай");
//     console.log(member.borrowedBooks);
// }
// else {
//     console.log("Зээлэх номын хязгаарт хүрсэн");
// }

// 17

// let seats = ["Сул", "Захиалсан", "Сул"];
// let selectedIndex = 2;

// if (selectedIndex < 0 || selectedIndex >= seats.length) {
//     console.log("Суудлын дугаар буруу");
// }
// else if (seats[selectedIndex] === "Сул") {
//     seats[selectedIndex] = "Захиалсан";
//     console.log(seats);
// }
// else {
//     console.log("Энэ суудал захиалгатай");
// }

// 18

// let seats = ["Сул", "Сул", "Захиалсан", "Сул"];

// if (seats[0] === "Сул" && seats[1] === "Сул") {
//     seats[0] = "Захиалсан";
//     seats[1] = "Захиалсан";
//     console.log(seats);
// }
// else {
//     console.log("Хоёр суудлыг хамт захиалах боломжгүй");
// }

// 19

// let warehouseA = {stock: 12};
// let warehouseB = {stock: 5};

// let transferAmount = 4;

// if (transferAmount > 0 && transferAmount <= warehouseA.stock) {
//     warehouseA.stock = warehouseA.stock - transferAmount;
//     warehouseB.stock = warehouseB.stock + transferAmount;
//     console.log(`warehouseA.stock нь ${warehouseA.stock}, warehouseB.stock нь ${warehouseB.stock}.`);
// } else {
//     console.log("Шилжүүлэх тоо буруу");    
// }

// 20

// let sender = {
//     balance: 5
// };

// let receiver = {
//     balance: 10000
// };

// let amount = 20000;
// let fee = 500;

// if (amount > 0 && sender.balance >= amount + fee) {
//     sender.balance = sender.balance - (amount + fee);
//     receiver.balance = receiver.balance + amount;
//     console.log(`Илгээгчийн үлдэгдэл ${sender.balance}, хүлээн авагчийн үлдэгдэл ${receiver.balance}.`);
// } else {
//     console.log("Insufficient balance.");    
// }

// 21

// let savings = {balance: 180000, goal: 200000};
// let deposit = 30000;

// if (deposit > 0) {
//     savings.balance = savings.balance + deposit;
//     if (savings.balance > savings.goal) {
//         console.log(`Зорилгодоо хүрлээ. ${savings.balance - savings.goal} төгрөгөөр давсан.`);
//     } else {console.log(`Зорилгодоо хүрхэд ${savings.goal - savings.balance} төгрөг дутуу.`)}
// }

// 22

// let registration = {
//     documents: ["Иргэний үнэмлэх", "Цээж зураг"],
//     isPaid: true
// };

// if (
//     !registration.documents.includes("Иргэний үнэмлэх") ||
//     !registration.documents.includes("Цээж зураг")
// ) {
//     console.log("Баримт бичиг дутуу");
// }
// else if (registration.isPaid === false) {
//     console.log("Төлбөр төлөөгүй");
// }
// else {
//     console.log("Бүртгэл баталгаажлаа");
// }

// 23 

// let learner = {
//     completedCourses: ["HTML", "CSS"],
//     isActive: true
// };

// if (
//     learner.completedCourses.includes("HTML") &&
//     learner.completedCourses.includes("CSS") &&
//     learner.isActive === true
// ) {
//     learner.canEnroll = true;
//     console.log(learner.canEnroll);
// }
// else {
//     learner.canEnroll = false;
//     console.log(learner.canEnroll);
// }

// 24

// let result = {
//     theory: 85,
//     practice: 55
// };

// if (result.theory >= 60 && result.practice >= 60) {
//     console.log("Тэнцсэн");
// }
// else if (result.theory < 60 && result.practice < 60) {
//     console.log("Хоёр шалгалтыг дахин өгнө");
// }
// else if (result.theory < 60) {
//     console.log("Онолын шалгалтыг дахин өгнө");
// }
// else {
//     console.log("Дадлагын шалгалтыг дахин өгнө");
// }

// 25

// let players = [
//     {
//         name: "Ану",
//         score: 100,
//         time: 45
//     },
//     {
//         name: "Бат",
//         score: 100,
//         time: 42
//     }
// ];

// if (players[0].score > players[1].score) {
//     console.log(players[0].name + " яллаа");
// }
// else if (players[0].score < players[1].score) {
//     console.log(players[1].name + " яллаа");
// }
// else if (players[0].score === players[1].score && players[0].time < players[1].time) {
//     console.log(players[0].name + " яллаа");
// }
// else if (players[0].score === players[1].score && players[0].time > players[1].time) {
//     console.log(players[1].name + " яллаа");
// }
// else {
//     console.log("Тэнцээ");
// }

// 26

// let products = [
//     { name: "Дэвтэр", price: 3500 },
//     { name: "Үзэг", price: 2000 },
//     { name: "Баллуур", price: 1500 }
// ];

// let cheapest = products[0];

// if (products[1].price < cheapest.price) {
//     cheapest = products[1];
// } 

// if (products[2].price < cheapest.price) {
//     cheapest = products[2];
// }

// console.log(cheapest.name);

// 27

// let delivery = {
//     zone: "Захын бүс",
//     isExpress: true
// };

// let deliveryFee = 0;
// let isValidZone = true;

// switch (delivery.zone) {
//     case "Төв":
//         deliveryFee = 3000;
//         break;

//     case "Захын бүс":
//         deliveryFee = 5000;
//         break;

//     case "Орон нутаг":
//         deliveryFee = 10000;
//         break;

//     default:
//         isValidZone = false;
// }

// if (isValidZone) {
//     if (delivery.isExpress === true) {
//         deliveryFee = deliveryFee + 2000;
//     }

//     console.log(deliveryFee);
// } else {
//     console.log("Хүргэлтийн бүс буруу");
// }

// 28

// let order = {
//     status: "Бэлтгэж байна",
//     isPaid: true,
//     total: 45000
// };

// if (order.status === "Хүлээгдэж байна" || order.status === "Бэлтгэж байна") {
//     order.status = "Цуцлагдсан";

//     if (order.isPaid === true) {
//         order.refundAmount = order.total;
//         console.log(`status нь ${order.status}, refundAmount нь ${order.refundAmount}.`);
//     } else {
//         order.refundAmount = 0;
//     }
// }

// 29

// let purchase = {
//     daysSincePurchase: 5,
//     hasReceipt: true,
//     isDamaged: false
// };

// if (purchase.daysSincePurchase > 7) {
//     console.log("Буцаах хугацаа хэтэрсэн");
// } else if (purchase.hasReceipt === false) {
//     console.log("Баримт байхгүй");
// } else if (purchase.isDamaged === true) {
//     console.log("Бараа гэмтсэн");
// } else {
//     console.log("Буцаах боломжтой");
// }

// 30

let cart = [
    {
        name: "Дэвтэр",
        quantity: 2,
        stock: 5
    }
];

let addQuantity = 3;

if (addQuantity > 0 && cart[0].quantity + addQuantity <= cart[0].stock) {
    cart[0].quantity = cart[0].quantity +  addQuantity;
    console.log("Эхний барааны quantity нь", cart[0].quantity);
} else {
    console.log("Тоо ширхгийг нэмэх боломжгүй");
}