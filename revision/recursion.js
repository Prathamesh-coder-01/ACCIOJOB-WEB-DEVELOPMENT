// Print the number form 1 to n :

// function printNum(num) {
//   if (num === 0) {
//     return 0;
//   }+
//   printNum(num - 1);
//   console.log(num);
// }
// printNum(10);

// -----------------------------------------------------------------------

// print n to 1 :

// function printNum(num) {
//   if (num === 0) {
//     return 0;
//   }

//   console.log(num);
//   printNum(num - 1);
// }
// printNum(10);
// -----------------------------------------------------------------------

// find the factorial of number :

// function factorial(num) {
//   if (num === 1) {
//     return 1;
//   }
//   return num * factorial(num - 1);
// }
// console.log(factorial(5));

// -----------------------------------------------------------------------

// sum of number:

// function sum(num) {
//   if (num === 0) {
//     return 0;
//   }

//   return (num % 10) + sum(Math.floor(num / 10));
// }
// console.log(sum(12345));

// -----------------------------------------------------------------------

// sum till num

// function sumOfNumber(num) {
//   if (num === 0) {
//     return 0;
//   }
//   return num + sumOfNumber(num - 1);
// }
// console.log(sumOfNumber(5));

// -----------------------------------------------------------------------

// find the power of number :

// function powerOfNumber(num, power) {
//   if (power === 0) {
//     return 1;
//   }

//   return num * powerOfNumber(num, power - 1);
// }
// console.log(powerOfNumber(2, 3));

// -----------------------------------------------------------------------

// reverse string :

// function revStr(str) {
//   if (str === "") {
//     return str;
//   }

//   return revStr(str.slice(1)) + str[0];
// }
// console.log(revStr("HELLO"));
// -----------------------------------------------------------------------
// Fabonachi number :
// function fabonachi(num) {
//   if (num === 0 || num === 1) {
//     return num;
//   }
//   return fabonachi(num - 1) + fabonachi(num - 2);
// }
// console.log(fabonachi(6));
// -----------------------------------------------------------------------

// print fabonachi till number
// function fabonachi(num) {
//   if (num <= 1) {
//     return num;
//   }
//   return fabonachi(num - 1) + fabonachi(num - 2);
// }
// for (let i = 0; i <= 6; i++) {
//   console.log(fabonachi(i));
// }
// -----------------------------------------------------------------------
// print the od number :

// function printOddNumber(num) {
//   if (num === 0) {
//     return 0;
//   }
//   let digti = num % 10;

//   printOddNumber(Math.floor(num / 10));
//   if (digti % 2 === 0) {
//     console.log(digti);
//   }
// }
// printOddNumber(123456);
// -----------------------------------------------------------------------



