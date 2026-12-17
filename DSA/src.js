// let mat = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];

// for (let i = 0; i < mat.length; i++) {
//   let row = [];
//   for (let j = mat[i].length-1;j>=0;j--){
//     row.push(mat[j][i]);
//   }
//   console.log(row);
// }
let mat2 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

for(let i=0;i<mat2.length;i++){
    for(let j=mat2[i].length-1;j>=0;j--){
        if(i>j){
            let temp=mat2[i][j]
            mat2[i][j]=mat2[j][i]
            mat2[j][i]=temp;
        
        }

    }
}
console.log(mat2)
for(let i=0;i<mat2.length;i++){
    let row=[]
    for(let j=mat2[i].length-1;j>=0;j--){
        row.push(mat2[i][j])
    }
    console.log(row)
}
