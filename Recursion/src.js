// function printNumber(num) {
//   if (num === 0) return 0;

//   printNumber(num - 1);
//   console.log(num);
// }
// printNumber(10);

// function printNumber(num) {
//   if (num === 0) return 0;

//   console.log(num);
//   printNumber(num - 1);
// }
// printNumber(10);

// function sumOfNumber(num) {
//   if (num === 0) {
//     return 0;
//   }

//   return num + sumOfNumber(num - 1);
// }
// console.log(sumOfNumber(5));

// function sumOfNumber(num) {
//   if (num === 0) {
//     return 0;
//   }

//   return (num % 10) + sumOfNumber(Math.floor(num / 10));
// }
// console.log(sumOfNumber(12345));

// function factorial(fact) {
//   if (fact <= 1) {
//     return 1;
//   }

//   return fact * factorial(fact - 1);
// }
// console.log(factorial(5));

// function calculatePower(num, power) {
//   if (power === 0) {
//     return num;
//   }
//   return num + calculatePower(num, power - 1);
// }
// console.log(calculatePower(2, 3));

function printOdd(num) {
  if (num === 0) {
    return 0;
  }
  printOdd(num - 1);

  if (num % 2 !== 0) {
    console.log(num);
  }
}
printOdd(10);
