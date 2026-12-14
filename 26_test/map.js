/*
Arrays:
map()
filter()
reduce()
forEach()
find()
some()
every()
includes()

Strings:
toUpperCase()
toLowerCase()
includes()
split()
slice()
replace()
trim()

Objects:
Object.keys()
Object.values()
Object.entries()

*/

// let mat = [
//   [1, 2, 3],
//   [5, 6, 7],
//   [9, 10, 11],
// ];

// for (let i = 0; i < mat.length; i++) {
//   for (let j = 0; j < mat.length; j++) {
//     if (i < j) {
//       let temp = mat[i][j];
//       mat[i][j] = mat[j][i];
//       mat[j][i] = temp;
//     }
//   }
// }
// console.log(mat);
///////////////////////////////////////////////////////////////////////
// Bubble sort
// function bubbleSrot(arr) {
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
// let arr = [2, 4, 6, 7, 1, 8];
// console.log(bubbleSrot(arr));

///////////////////////////////////////////////////////////////////////

// function selectionSort(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     let minIndex = i;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] < arr[minIndex]) {
//         minIndex = j;
//       }
//     }
//     let temp = arr[i];
//     arr[i] = arr[minIndex];
//     arr[minIndex] = temp;
//   }
//   return arr;
// }

// let arr = [2, 4, 6, 7, 1, 8];
// console.log(selectionSort(arr));

///////////////////////////////////////////////////////////////////////

function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  let pivot = arr[0];
  let left = [];
  let right = [];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
console.log(quickSort([2, 4, 6, 7, 1, 8]));
