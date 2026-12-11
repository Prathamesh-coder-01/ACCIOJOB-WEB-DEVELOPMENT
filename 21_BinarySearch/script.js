// let arr = [1, 2, 3, 4, 5, 6, 7, 8];
// let target = 7;

// function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);
//     if (arr[mid] == target) {
//       return true;
//     } else if (arr[mid] > target) {
//       right = mid - 1;
//     } else {
//       left = mid + 1;
//     }
//   }
//   return false;
// }
// console.log(binarySearch(arr, target));
// //  T.C --> 0(log2(n))
// //  S.C --> 0(1)
//--------------------------------------------------------------------------------

// Binary search for arr for Firest occurance in the array :
// let arr = [1, 2, 3, 4, 4, 5, 5];
// let target = 5;
// function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;
//   let ans = -1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);
//     if (arr[mid] == target) {
//       ans = mid;
//       right = mid - 1;
//     } else if (arr[mid] > target) {
//       right = mid - 1;
//     } else {
//       left = mid + 1;
//     }
//   }
//   return ans;
// }
// console.log(binarySearch(arr, target));
//---------------------------------------------------

// Binary search for last occurance of an target elemrnt in arr

let arr = [1, 2, 2, 3, 4, 4, 5, 5, 6];
let target = 5;

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let ans = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] == target) {
      ans = mid;
      left = mid + 1;
    } else if (arr[mid] > target) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return ans;
}
console.log(binarySearch(arr, target));
