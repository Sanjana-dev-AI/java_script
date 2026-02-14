// reduces the array to a single value
let num=[1,2,3,4];
let finalVal=num.reduce((res,el)=>res+el);
console.log(finalVal); // 10
console.log(num); // [1,2,3,4] original array is not changed