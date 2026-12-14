// let mat = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];
//////////////////////////////////////////////////////////////////////////////////
// print the secondary diagonal
// for (let i = 0; i < mat.length; i++) {
//   for (let j = 0; j < mat.length; j++) {
//     if (i + j === mat.length - 1) {
//       //   console.log(mat[i][j]);
//     }
//   }
// } // op =3 5 7
//////////////////////////////////////////////////////////////////////////////////
// Print the diagonal from right to left
// for (let i = 0; i < mat.length; i++) {
//   for (let j = 0; j < mat.length; j++) {
//     if (i === j) {
//       //   console.log(mat[i][j]);
//     }
//   }
// } // op = 1 5 9

//////////////////////////////////////////////////////////////////////////////////
// Print the diagonal from bottom right to left
// for (let i = mat.length; i >= 0; i--) {
//   for (let j = 0; j < mat.length; j++) {
//     if (i === j) {
//       //   console.log(mat[i][j]);
//     }
//   }
// }
//////////////////////////////////////////////////////////////////////////////////
// TRANSPOSE MATRIX IN JAVASCRIPT :-

// let mat = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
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
// [
//   [1, 4, 7],
//   [2, 5, 8],
//   [3, 6, 9],
// ];

//-------------------------------------------------------------------------------------
// * Binary search
// function binarySearch(arr, target) {
//   let start = 0;
//   let end = arr.length - 1;

//   while (start <= end) {
//     let mid = Math.floor((start + end) / 2);
//     if (arr[mid] === target) {
//       return mid;
//     }
//     if (arr[mid] < target) {
//       start = mid + 1;
//     } else {
//       end = mid - 1;
//     }
//   }
//   return -1;
// }

// let arr = [1, 2, 3, 4, 5, 6, 6, 7, 8];
// console.log(binarySearch(arr, 7)); // 6
// console.log(binarySearch(arr, 6)); // 6
// console.log(binarySearch(arr, 9)); // -1

// ---------------------------------------------------------------------------
// FIND THE LAST OCCURANCE USING BINARY SEARCH :

// function firstOccurance(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;
//   let ans = -1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);

//     if (arr[mid] === target) {
//       ans = mid;
//       right = mid - 1;
//     } else if (arr[mid] < target) {
//       left = mid + 1;
//     } else {
//       right = mid - 1;
//     }
//   }
//   return ans;
// }
// let arr = [1, 2, 3, 3, 3, 4, 5];
// console.log(firstOccurance(arr, 3));

//-----------------------------------------------------------------------------
// FIND THE LAST OCCURANCE USING BINARY SEARCH :

// function lastOccurance(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;
//   let ans = -1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);

//     if (arr[mid] === target) {
//       ans = mid;
//       left = mid + 1;
//     } else if (arr[mid] < target) {
//       left = mid + 1;
//     } else {
//       right = mid - 1;
//     }
//   }
//   return ans;
// }
// let arr = [1, 2, 2, 3, 4, 5, 5];
// console.log(lastOccurance(arr, 5));
// ------------------------------------------------------------------------------

//=======================================  BUBBLE SORT  =========================================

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
// let arr = [1, 4, 5, 7, 2, 9, 6];
// console.log(bubbleSort(arr)); // [ 1, 2, 4, 5,6, 7, 9]
// ============================ INSERSION SORT ===========================================

function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = key;
  }

  return arr;
}

let arr = [5, 3, 8, 1, 2, 4, 7];

console.log(insertionSort(arr));

