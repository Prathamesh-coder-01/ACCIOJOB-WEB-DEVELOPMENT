// binarySearch :
// function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;
//   let ans = -1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);
//     if (arr[mid] === target) {
//       ans = mid;
//       right = mid - 1; // for first
//       //   left = mid + 1; // For last :
//     } else if (arr[mid] > target) {
//       right = mid - 1;
//     } else {
//       left = mid + 1;
//     }
//   }
//   return ans;
// }

// let arr = [1, 2, 3, 3, 4, 4, 5, 5];
// console.log(binarySearch(arr, 4));

// // Bubble sort :
// function bubbleSort(arr) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = 0; j < arr.length - 1; j++) {
//       if (arr[j] > arr[j + 1]) {
//         let temp = arr[j];
//         arr[j] = arr[j + 1];
//         arr[j + 1] = temp;
//       }
//     }
//   }
//   return arr;
// }
// let arr = [1, 6, 3, 8, 4, 9, 5];
// console.log(bubbleSort(arr));

// Selection Sort :

// function selectionSort(arr) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     let minimm = i;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] < arr[minimm]) {
//         minimm = j;
//       }
//     }
//     let temp = arr[i];
//     arr[i] = arr[minimm];
//     arr[minimm] = temp;
//   }
//   return arr;
// }
// let arr = [5, 7, 1, 3, 4, 2, 9, 2];
// console.log (selectionSort(arr))

// quick Sort :
// function quickSort(arr) {
//   if (arr.length <= 1) {
//     return arr;
//   }
//   let pivot = arr[arr.length - 1];
//   let left = [];
//   let right = [];

//   for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i] < pivot) {
//       left.push(arr[i]);
//     } else {
//       right.push(arr[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(right)];
// }

// let arr = [4, 3, 2, 1, 2, 3, 4, 6, 8, 3, 9];
// console.log(quickSort(arr));

// sum of digit
// function sumOfDigit(n) {
//     if (n === 0) {
//         return 0;
//     }
//     return n % 10 + sumOfDigit(Math.floor(n / 10));
// }
// console.log(sumOfDigit(12345))

// Factorial of number
// function factorial(fact) {
//     if (fact === 1) {
//         return 1;
//     }
//     return fact * factorial(fact - 1)
// }

// console.log(factorial(5))

// Find the maximum of the arr
// function findMax(arr, i, ans) {
//     if (i == arr.length) {
//         console.log(ans);
//         return;
//     }

//     if (arr[i] > ans)
//         ans = arr[i];
//     findMax(arr, i + 1, ans);
// }
// let arr = [1, 2, 8, 4, 5];

// findMax(arr, 0, -Infinity);

// let str = "hello";
// let result = str.slice(1, -1);
// console.log(result);

// reverse string

// function reverse(str) {
//     if (str === "") {
//         return str;
//     }
//     return reverse(str.slice(1)) + str[0]
// }
// console.log(reverse("Hello"))

// check Palindrome string :

// function isPalindrome(str) {
//     if (str.length <= 1) {
//         return true;
//     }
//     if (str[0] !== str[str.length - 1]) {
//         return false;
//     }
//     return isPalindrome(str.slice(1, -1))
// }

// console.log(isPalindrome("madam"))// true
// console.log(isPalindrome("hello"))// false
// console.log(isPalindrome("h"))// true

// fabonachi searies:

// function fabonacchi(num) {
//     if (num == 1 || num == 2) {
//         return 1;
//     }

//     return (fabonacchi(num - 1) + fabonacchi(num - 2));
// }
// console.log(fabonacchi(7))

// reverse number

// reverse       number
// function reverseNum(n, rev = 0) {
//     if (n === 0) {
//         return rev;
//     }
//     return reverseNum(Math.floor(n / 10), rev * 10 + (n % 10));
// }

// // check palindrome number :
// function isPalindrome(n) {
//     return n === reverseNum(n)

// }
// let num = 121;
// if (isPalindrome(num)) {
//     console.log("Is a Palindrome number")
// } else (
//     console.log("Is Not a Palindrome Number")
// )

// function isPalindrome(arr) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left <= right) {
//     if (arr[left] !== arr[right]) {
//       return false;
//     }
//     left++;
//     right--;
//   }
//   return true;
// }
1
// let arr = [1, 2, 1];
// console.log(isPalindrome(arr));

// let mat = [
//   [1, 4, 7, 1],
//   [2, 5, 8, 0],
//   [3, 6, 9, 5],
// ];

// let transpose = [];

// for (let j = 0; j < mat[0].length; j++) {
//   let cloumnItem = [];
//   for (let i = 0; i < mat.length; i++) {
//     cloumnItem.push(mat[i][j]);
//   }
//   transpose.push(cloumnItem);
// }
// console.log(transpose);
