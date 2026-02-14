// # expands an iteable into multiple value
let arr1=[1,2,3];
let arr2=[4,5,6];
let arr3=[...arr1,...arr2];
console.log(arr3); // [1,2,3,4,5,6]
let arr4=[1,2,3,,45,5];
console.log(...arr4);