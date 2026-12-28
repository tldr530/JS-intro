// 01

// for (i = 1; i <= 5; i++) {
//   for (j = 1; j <= 3; j++) {
//     console.log(i);
//   }
// }

// 02

// for (i = 1; i <= 3; i++) {
//   line = "";
//   for (j = 1; j <= 4; j++) {
//     line += j + " ";
//   }
//   console.log(line);
// }

// 03

// for (i = 1; i <= 5; i++) {
//   line = "";
//   for (j = 1; j <= i; j++) {
//     line += i + " ";
//   }
//   console.log(line);
// }

// 04

// for (i = 1; i <= 5; i++) {
//   line = "";
//   for (j = 1; j <= 10; j++) {
//     line = i + " x " + j + " = " + i * j;
//     console.log(line);
//   }
// }

// 05

// for (i = 1; i <= 3; i++) {
//   line = "";
//   for (j = 1; j <= 3; j++) {
//     line += `(${i}, ${j}) `;
//   }
//   console.log(line);
// }

// 06

// for (i = 1; i <= 5; i++) {
//   for (j = 1; j <= 5; j++) {
//     k = (i + j) % 6;
//     if (k === 0) {
//       console.log("(" + i + ", " + j + ")");
//     }
//   }
// }

// 07

// for (i = 1; i <= 4; i++) {
//   for (j = 1; j <= 4; j++) {
//     if (i < j) {
//       console.log("(" + i + ", " + j + ")");
//     }
//   }
// }

// 08

// function math(m) {
//   for (i = m; i <= 10; i++) {
//     for (j = 1; j <= i; j++) {
//       k = i % j;
//       if (k === 0) {
//         console.log(j);
//       }
//     }
//   }
// }

// math(10);

// 09

// for (i = 1; i <= 5; i++) {
//   for (j = 1; j <= 5; j++) {
//     i *= j;
//     console.log(i);
//   }
// }

// 10

let size = 4;
line = "";

for (i = 1; i <= 4; i++) {
  for (j = size; j <= size; j++) {
    line = "*";
    console.log(line);
  }
}
