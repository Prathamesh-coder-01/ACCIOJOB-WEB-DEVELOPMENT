// Print the num from 1 to n

// function printnum(n) {
//   if (n === 0) {
//     return 0;
//   }
//   printnum(n - 1);
//   console.log(n);
// }
// printnum(5);
//--------------------------------------------------------------------------------------------
// print fact

// function factorial(fact) {
//   if (fact === 1) {
//     return 1;
//   }
//   return fact * factorial(fact - 1);
// }
// console.log(factorial(5));
//--------------------------------------------------------------------------------------------
// sum of digit

// function sumOfDigit(sum) {
//   if (sum === 0) {
//     return 0;
//   }

//   return (sum % 10) + sumOfDigit(Math.floor(sum / 10));
// }
// console.log(sumOfDigit(12345));
//--------------------------------------------------------------------------------------------
// SUM of 1 to N

// function totalsum(n) {
//   if (n === 0) {
//     return 0;
//   }
//   return n + totalsum(n - 1);
// }
// console.log(totalsum(5)); //15

//--------------------------------------------------------------------------------------------

// Find the maximum number of an Array
// let arr = [1, 2, 4, 5, 7, 8, 9, 3];
// let ans = -Infinity;
// function maximumNum(arr, i) {
//   if (i === arr.length) return;
//   if (arr[i] > ans) ans = arr[i];
//   maximumNum(arr, i + 1);
// }
// maximumNum(arr, 0);

///////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////

//  Print 1 t0 n:
// function printnum(num) {
//   if (num === 0) {
//     return;
//   }
//   console.log(num);
//   return printnum(num - 1);
// }
// printnum(10);
///////////////////////////////////////////////////////////
// Print the arr element

// function printArr(arr, index = 0) {
//   if (index === arr.length) {
//     return;
//   }
//   console.log(arr[index]);

//   return printArr(arr, index + 1);
// }
// console.log(printArr([1, 2, 3, 4, 5]));
///////////////////////////////////////////////////////////
// Reverse number:
function revnum(num, rev = 0) {
  if (num === 0) {
    return rev;
  }
  return revnum(Math.floor(num / 10), rev * 10 + (num % 10));
}
console.log(revnum(12345));

function isPalindrome(num) {
  return num === revnum(num);
}
console.log(isPalindrome(121));
///////////////////////////////////////////////////////////
//reverse string :

function revstr(str) {
  if (str === "") {
    return "";
  }

  return revstr(str.slice(1)) + str[0];
}
console.log(revstr("HELLO"));
///////////////////////////////////////////////////////////