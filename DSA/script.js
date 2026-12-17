// let n =5;
// let row =" ";
// for (let i=0; i<=n; i++){
//     row+="*"
// }
// console.log(row) //
//
// *****`
//=================================================================================

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let star = " ";
//     for (let j = 1; j <= n; j++) {
//         star += "*"
//     }
//     console.log(star)
// }
/*
 *****
 *****
 *****
 *****
 *****
 */

//=================================================================================

/*

*                                   for odd --> 2*i-1
**                                  for even--> 2*i
***
****
*****

 */
// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let star = "";
//     for (let j = 1; j <= i; j++) {
//         star += "*"
//     }
//     console.log(star)
// }

//=================================================================================

/*
 *****
 ****
 ***
 **
 *
 */

// let n = 5;`
// for (let i = n; i >= 1; i--) {
//     let star = "";
//     for (let j = 1; j <= i; j++) {
//         star += "*"
//     }
//     console.log(star);
// }

//=================================================================================
/*
 *
 **
 ***
 ****
 *****
 */

// let n=5;

// for (let i=1; i<n; i++){
//     let star ="";

//     for (let j=1; j<n-i; j++){
//         star+=" "
//     }
//     for (let j=1; j<=i; j++){
//         star+= "*"
//     }
//     console.log (star)
// }

//======================================================================================
/*
    *
   ***
  *****
 *******
*********

 */

// let n = 5;

// for (let i = 1; i <= n; i++) {
//     let star = "";

//     for (let j = 1; j <= n - i; j++) {
//         star += " ";
//     }
//     for (let j = 1; j <= 2 * i - 1; j++) {
//         star += "*";
//     }
//     console.log(star)
// }

//=====================================================================================
/*
    *
   ***
  *****
 *******
*********
*********
 *******
  *****
   ***
    *

 */
// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let star = "";
//     for (let j = 1; j <= n - i; j++) {
//         star += " ";
//     }
//     for (let j = 1; j <= 2 * i - 1; j++) {
//         star += "*"
//     }
//     console.log(star)
// }
// For second Half
// for (let i = n; i >= 1; i--) {
//     let star = "";

//     for (let j = 1; j <= n - i; j++) {
//         star += " ";
//     }
//     for (let j = 1; j <= 2 * i - 1; j++) {
//         star += "*";
//     }
//     console.log(star)
// }

//=================================================================================

/*

* * * * * * * * 
*             * 
*             * 
*             * 
*             * 
*             * 
*             * 
* * * * * * * * 

 */

// let n=8;
// for(let row=1;row<=n;row++){
//     let str="";
//     for(let col=1;col<=n;col++){
//         if(row==1 || row==n || col==1 || col==n){
//            str+="* ";
//         }else{
//            str+="  ";
//         }
//     }
//     console.log(str);
// }
//=================================================================================
// ===================================== matrix ====================================

// let arr = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12],
//     [13, 14, 15, 16]
// ];

// Print all the elements of the matrix:
// for (let i = 0; i < mat.length; i++) {
//     for (let j = 0; j < mat.length; j++) {
//         console.log(mat[i][j])
//     }
// }

// PRint all the coll wise matrix :

// for (let j=0; j<mat.length; j++){
//     for (let i=0; i<mat.length; i++){
//         console.log(mat[i][j])
//     }
// }

// Print the arr from right to left :

// for (let i = 0; i < arr.length; i++) {
//     for (let j = arr[i].length - 1; j >= 0; j--) {
//         console.log(arr[i][j]);
//     }
// }

// let arr = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12],
//     [13, 14, 15, 16]
// ];

// Print the Arrayfrom bottom right to left

// for (let j = arr.length - 1; j <= 0; j--) {
//     for (let i = 0; i >= arr.length; i++) {
//         console.log(arr[i][j])
//     }
// }

// Print the diagonal of the arr

// for (let i=0; i<arr.length; i++){
//     for (let j=0; j<arr.length; j++){
//         if (i === j){
//             console.log (arr[i][j])
//         }
//     }
// } // 1 6 11 16

// print the secondary diagonal :

// for (let i=0; i<arr.length; i++){
//     for (let j=0; j<arr.length; j++){
//         if (i+j === arr.length-1){
//             console.log(arr[i][j])
//         }
//     }
// } // 4 7 10 13 ;

//=============================================================================

// let arr = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12],
//     [13, 14, 15, 16]
// ];

// for (let i=0; i<arr.length; i++){
//     let row =[]
//     for (let j=0; j<arr[i].length; j++){
//         if (i==0 || i== arr.length-1 || j==0 || j== arr[i].length-1){
//             row+=(arr[i][j])
//         }
//     }
//     console.log (row)
// }

//========================================================================================

// let mat = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12],
//     [13, 14, 15, 16]
// ];

// Print the maximum Elemrnt from the given matrix:
// let maxElement = -Infinity;

// for (let i = 0; i < mat.length; i++) {
//     for (let j = 0; j < mat[i].length; j++) {
//         if (maxElement < mat[i][j]) {
//             maxElement = mat[i][j]
//         }
//     }
// }
// console.log (maxElement)

// Transpose the matrix  row --> coloum (&) coloun --> row
// for (let i = 0; i < mat.length; i++) {
//     for (let j = 0; j < mat[i].length; j++) {
//         if (i < j) {
//             let temp = mat[i][j];
//             mat[i][j] = mat[j][i];
//             mat[j][i] = temp;
//         }
//     }
// }
// console.log(mat)

// Boundry Traversal

// let matrix = [
//   [1, 2, 3, 4],
//   [5, 6, 7, 8],
//   [9, 10, 11, 12],
//   [13, 14, 15, 16],
// ];

// let rows = matrix.length;
// let cols = matrix[0].length;
// let result = [];

// // 1. Top row: left to right
// for (let j = 0; j < cols; j++) {
//   result.push(matrix[0][j]);
// }

// // 2. Right column: top to bottom
// for (let i = 1; i < rows; i++) {
//   result.push(matrix[i][cols - 1]);
// }

// // 3. Bottom row: right to left
// if (rows > 1) {
//   for (let j = cols - 2; j >= 0; j--) {
//     result.push(matrix[rows - 1][j]);
//   }
// }

// // 4. Left column: bottom to top
// if (cols > 1) {
//   for (let i = rows - 2; i > 0; i--) {
//     result.push(matrix[i][0]);
//   }
// }

// console.log(result);

// ============================= BINARY SEARCH =====================================

// function binarySearch(arr, target) {
//     let left = 0;
//     let right = arr.length - 1;

//     while (left <= right) {
//         let mid = Math.floor((left + right) / 2);
//         if (arr[mid] === target) {
//             return mid;
//         }
//         if (arr[mid] > target) {
//             right = mid - 1;
//         } else {
//             left = mid + 1;
//         }
//     }
//     return -1;
// }
// let arr = [1, 2, 3, 4, 5, 5];
// console.log(binarySearch(arr, 5))

// Find first occurance :

// let arr = [1, 2, 3, 3, 4, 4, 5, 5];
// function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;
//   let ans = -1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);

//     if (arr[mid] === target) {
//       ans = mid;
//       left = mid + 1;
//     } else if (arr[mid] > target) {
//       right = mid - 1;
//     } else {
//       left = mid + 1;
//     }
//   }
//   return ans;
// }
// console.log(binarySearch(arr, 3));

// Last Occurance :
// function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;
//   let ans = -1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);

//     if (arr[mid] === target) {
//       ans = mid;
//       left = mid + 1;
//     } else if (arr[mid] > target) {
//       right = mid - 1;
//     } else {
//       left = mid + 1;
//     }
//   }
//   return ans;
// }
// let arr = [1, 2, 3, 4, 4, 4, 5, 5];
// console.log(binarySearch(arr, 5));

// ======================= Map ANd set ====================

// let mp = new Map();

// mp.set("abhishek", 30);
// mp.set("Rahul", 20);
// mp.set("ram", 50);
// mp.set("shyam", 20);

// console.log(mp);

// console.log(mp.get("Rahul"));
// console.log (mp.has("ram"));
// console.log(mp.delete("shyam"))
// console.log (mp.clear())

// let mp = new Map();
// mp.set("Abhishek", 30);
// mp.set("Brijesh", 40);
// mp.set("Ramesh", 45);
// mp.set("Mahesh", 35);
// mp.set("Akash", 70);
// console.log(mp.get("Abhishek"));
// ->o(1)
// console.log(mp);

// Itrating on values : Using for of loop -->:

// for (let property of mp) {
//   console.log(property[0], property[1]);
// }

// for (let [key, value] of mp) {
//   console.log(typeof value, typeof value);
// }

// count the frequency of the arr :

// let arr = [1, 2, 3, 4, 4, 5, 5];
// let mp = new Map();

// for (item of arr) {
//   if (mp.has(item) == false) {
//     mp.set(item, 1);
//   } else {
//     let prevFreq = mp.get(item);
//     mp.set(item, prevFreq + 1);
//   }
// }
// console.log(mp);
// console.log(mp.size);

// Print the unique item of the arr :

// let arr = [8, 8, 2, 3, 4, 5, 5, 6, 6];
// let unique = new Set(arr);
// console.log(unique);

// let arr = [1, 2, 3, 4, 5, 6, 7];
// let arr = [1, 2, 3, 2, 3, 4, 5, 6, 7];

// function containdupl(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] == arr[j]) {
//         return true;
//       }
//     }
//     return false;
//   }
// }
// console.log(containdupl(arr));

// let arr = [1, 2, 2, 3, 4, 5, 5, 6, 3];
// function duplicate(arr) {
//   let st = new Set();

//   for (let i = 0; i < arr.length; i++) {
//     if (st.has(arr[i])) {
//       return true;
//     }
//     st.add(arr[i]);
//   }
//   return false;
// }
// console.log(duplicate(arr));

// ===================Filter===================================

// let arr = [1, 6, 1, 2, 2, 3, 3, 5];

// let result = arr.filter((num) => num > 2);
// console.log(result);

// let res = arr.sort((a, b) => a - b);
// console.log(res); // sort the array in asending array

// let age = [10, 20, 30, 40, 50];

// let adult = age.filter((age) => age >= 18);
// console.log(adult);

// let names = ["Amit", "Rahul", "Anu", "Priya"];
// let result = names.filter((name) => name.startsWith("A"));
// console.log(result);

// let products = [
//   { name: "Pen", price: 20 },
//   { name: "Bag", price: 800 },
//   { name: "Book", price: 200 },
//   { name: "Shoes", price: 1200 },
// ];

// let result = products.filter((products) => products.price > 500);
// console.log(result);

// function bubbleSort(arr) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = 0; j < arr.length - 1 - i; j++) {
//       if (arr[j] > arr[j + 1]) {
//         let temp = arr[j];
//         arr[j] = arr[j + 1];
//         arr[j + 1] = temp;
//       }
//     }
//   }
//   return arr;
// }

// let arr = [5, 4, 3, 2, 1, 9, 8, 7, 6];

// console.log(bubbleSort(arr));

// Selection sort :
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
// let arr = [5, 4, 3, 2, 1, 8, 7, 6];
// console.log(selectionSort(arr));

// Quick Sort :

// function quickSort(arr) {
//   if (arr.length <= 1) {
//     return arr;
//   }

//   let pivot = arr[arr.length - 1];
//   let left = [];
//   let rigth = [];

//   for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i] < pivot) {
//       left.push(arr[i]);
//     } else {
//       rigth.push(arr[i]);
//     }
//   }
//   return [...quickSort(left), pivot, ...quickSort(rigth)];
// }

// let arr = [7, 6, 5, 4, 3, 2, 1];
// console.log(quickSort(arr));


