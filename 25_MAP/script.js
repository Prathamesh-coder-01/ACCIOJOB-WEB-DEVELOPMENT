// let numbers = [1, 2, 3, 4, 5, 6];
// Even number
// let even = numbers.filter((num) => num % 2 === 0);
// console.log(even);
// //odd Number
// let odd = numbers.filter((num) => num % 2 !== 0);
// console.log(odd);

// // get num greter then 5:

// let max = numbers.filter((num) => num >= 4);
// console.log(max);

// let names = ["Ram", "Rahul", "Amit", "Priya", "John"];
// let result = names.filter((name) => name.length > 4);
// console.log(result);

// let mp = new Map();
// mp.set("Abhishek", 23);
// mp.set("Shiv", 23);
// mp.set("hari", 23);
// // console.log(mp);

// // mp.get(key);
// // console.log(mp.get("Abhishek"));

// mp.has(key)
// console.log (mp.key("hari"))

// MAP -->

// let arr = [4, 3, 2, 1];

// // Double the given array
// function callback(item, index, arr) {
//     return 2 * item;
// }
// let double = arr.map(callback);

// console.log(double);

// // Triple the given array
// function triplearr(item, index, arr) {
//     return 3 * item;
// }
// let three = arr.map(triplearr);
// console.log(three)

//Using arrow function :
// let arr = [4, 3, 2, 1];
// let tripple = arr.map((item) => item * 3);
// console.log(tripple)

// let prise = [5, 6, 7, 8, 9]

// let removePercentage = prise.map((item) => item % 20);
// console.log(removePercentage);

// ////////////////////////////////////////////////////////////////////////////////////////////////

// let student = [
//     {
//         name: "Akash",
//         score: 40,
//         age: 20
//     },
//     {
//         name: "vikas",
//         score: 560,
//         age: 35
//     },
//     {
//         name: "Ram",
//         score: 60,
//         age: 30
//     },

// ];

// return the name of the student:
// let names = student.map((student) => student.name , student.age);
// console.log(names)

//
// let transformData = student.map((student) => {
//     return {
//         // name: student.name,
//         // score: student.score,
//         // age: student.age,
//         ...student,// object De-stracturing
//         isEligiblity: student.score > 40 && student.age > 20,

//     }
// })

// console.log(transformData)

// let arr = [1, 2, 3, 4, 5, 6, 7, 8]

// let transform = arr.map((item, index) => [item, index])
// console.log(transform)

// let even = arr.map((item) => item % 2 === 0);
// console.log(even)

// let even = arr.filter((item) => item % 2 == 0);
// console.log(even) // 2,4,6,8

// let newarr= arr.filter((item)=>  item >=2);
// console.log (newarr)// 2,3,4,5,6,7,8

// ----------------------------------------------------------------------------

let student = [
  {
    name: "Akash",
    score: 40,
    age: 20,
  },
  {
    name: "vikas",
    score: 560,
    age: 35,
  },
  {
    name: "Ram",
    score: 60,
    age: 30,
  },
];

let studentData = student.filter((student) => student.age > 20);
console.log(studentData);


