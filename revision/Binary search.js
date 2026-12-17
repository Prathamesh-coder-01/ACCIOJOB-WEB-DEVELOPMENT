// Binary search :
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let ans = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      ans = mid;
      //   right = mid - 1; // for first occurance 
      left = mid + 1; // For last occurance:
    } else if (arr[mid] > target) {
      right = mid - 1;
      
    } else {
      left = mid + 1;
    }
  }
  return ans;
}
// let arr = [2, 3, 4, 5, 6, 7, 8]; // 3
let arr = [2, 2, 3, 4, 4, 5, 6, 6, 7];
console.log(binarySearch(arr, 6));
