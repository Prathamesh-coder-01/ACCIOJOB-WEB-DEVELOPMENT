// for (let i = 1; i <= 5; i++) {
//   for (let j = 1; j <= 5; j++) {
//     console.log(i, j);
//   }
// }

// let num = 5;

// for (let i = 1; i <= 10; i++) {
//   console.log(num, "X", i, "=", num * i);
// }

let arr = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

let result = [];
for (let j = 0; j < arr.length; j++) {
  let row = [];

  for (let i = 0; i < arr.length; i++) {
    row.push(arr[i][j]);
  }
  result.push(row);
}
console.log(result);

// diagonal
// for (let i = 0; i < arr.length; i++) {
//   for (let j = 0; j < arr[i].length; j++) {
//     if (i === j) {
//       console.log(arr[i][j]);
//     }
//   }
// }

// for (let i= arr.length-1; i>=0; i--){
//     for (let j=0; j<=arr.length; j++){
//         if ()
//     }
// }
