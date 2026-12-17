// function printNum(n) {
//   if (n === 0) {
//     return;
//   }
//   printNum(n - 1);
//   console.log(n);
// }
// printNum(5);

// find the sum of num :

// Sum of number  :
// function SumOfNum(n, sum) {
//   if (n === 0) {
//     console.log(sum);
//     return;
//   }
//   sum += n;
//   SumOfNum(n - 1, sum);
// }
// SumOfNum(5.0);

// Factioral of number :
// function factorial(fact) {
//   if (fact === 1) {
//     return 1;
//   }
//   return fact * factorial(fact - 1);
// }
// console.log(factorial(5));

// Palindrome number :

// function isPalindrome(num, rev = 0) {
//   if (num === 0) {
//     return rev;
//   }
//   return isPalindrome(Math.floor(num / 10), rev * 10 + (num % 10));
// }

// let num = 121;
// let ans = isPalindrome(num);
// if (num === ans) {
//   console.log("Is a Palindrome number");
// } else {
//   console.log("Is Not a Palindrome Number");
// }

// Print prime number

// function isPrime(num, i = 2) {
//   if (num <= 1) {
//     return false;
//   }
//   if (i > Math.sqrt(num)) {
//     return true;
//   }
//   if (i % 10 === 0) {
//     return false;
//   }
//   return isPrime(num, i + 1);
// }

// let num = 7;
// if (isPrime(num)) {
//   console.log("Prime Number");
// } else {
//   console.log("Not a Prime Number");
// }

// // Matrix :

let arr = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

for (let i = 0; i < arr.length; i++) {
  let row = [];
  for (let j = 0; j < arr[i].length; j++) {
    row += " ";
    if (i == 0 || i == arr.length - 1 || j == 0 || j == arr[i].length - 1) {
      row += arr[i][j];
    }
  }
  console.log(row);
}
