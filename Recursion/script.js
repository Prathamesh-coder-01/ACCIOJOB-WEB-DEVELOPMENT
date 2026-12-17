// Print the number form 1 to N
// function printNumber(num) {
//   if (num === 0) {
//     return 0;
//   }
//   printNumber(num - 1);
//   console.log(num);
// }
// printNumber(10);

// print number from N to 1:
// function printNumber(num) {
//   if (num === 0) {
//     return 0;
//   }

//   console.log(num);
//   printNumber(num - 1);
// }
// printNumber(10);
// -------------------------------------------------------

// Print the factorial of number :
// function printFactorial(fact) {
//   if (fact === 0 || fact === 1) {
//     return 1;
//   }
//   return fact * printFactorial(fact - 1);
// }
// console.log(printFactorial(5));
// -------------------------------------------------------

// print the power of number :
// function printPower(num, power) {
//   if (power === 0) {
//     return 1;
//   }
//   return num * printPower(num, power - 1);
// }
// console.log(printPower(2, 2));
// -------------------------------------------------------
// print the sum of 1 to n :
// function sumOfNumber(num) {
//   if (num === 0) {
//     return 0;
//   }

//   return num + sumOfNumber(num - 1);
// }
// console.log(sumOfNumber(5));

// -------------------------------------------------------
// print the power of the number :

// function power(num, p) {
//   if (p === 0) {
//     return 1;
//   }

//   return num * power(num, p - 1);
// }
// console.log(power(2, 3));
// -------------------------------------------------------

// find the nth fabonachi number :

// function fabonachi(num) {
//   if (num === 0 || num === 1) {
//     return num;
//   }

//   return fabonachi(num - 1) + fabonachi(num - 2);
// }
// console.log(fabonachi(5));

// -------------------------------------------------------
//count the digi in nuber :

// function countNum(num) {
//   if (num === 0) {
//     return 0;
//   }

//   return 1 + countNum(Math.floor(num / 10));
// }
// console.log(countNum(123456));
// -------------------------------------------------------
// Reverse the string :
// function reverseStr(str) {
//   if (str === "") {
//     return str;
//   }

//   return reverseStr(str.slice(1)) + str[0];
// }
// console.log(reverseStr("HELLO"));
// -------------------------------------------------------
//checkwethre the str is Palindrome :

// function ispalindrome(str) {
//   if (str.length <= 1) {
//     return true;
//   }

//   if (str[0] !== str[str.length - 1]) {
//     return false;
//   }
//   return ispalindrome(str.slice(1, -1));
// }
// console.log(ispalindrome("MADAM"));
// console.log(ispalindrome("name"));
// -------------------------------------------------------
// find the sum of the digit :
// function digiSum(num) {
//   if (num === 0) {
//     return 0;
//   }

//   return (num % 10) + digiSum(Math.floor(num / 10));
// }
// console.log(digiSum(12345));
// -------------------------------------------------------
// Print odd number till n :
// function printOdd(num) {
//   if (num === 0) return;

//   printOdd(num - 1);

//   if (num % 2 !== 0) {
//     console.log(num);
//   }
// }
// printOdd(10);
// -------------------------------------------------------
// print thenumber odd
// function printEven(num) {
//   if (num === 0) {
//     return 0;
//   }

//   printEven(num - 1);

//   if (num % 2 === 0) {
//     console.log(num);
//   }
// }
// printEven(12);
//

// function printOdd(num) {
//   if (num === 0) {
//     return 0;
//   }

//   let digit = num % 10;
//   printOdd(Math.floor(num / 10));
//   if (digit % 2 !== 0) {
//     console.log(digit);
//   }
// }

// printOdd(123456789);
