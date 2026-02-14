// every return true if every elment of array give true for some function else returns false

let num=[1,2,3,4,5];
let isEven=num.every((el)=>{return el%2==0; }); console.log(isEven);// every method is used to test whether all elements in the array pass the test implemented by the provided function. It returns a Boolean value. It does not modify the original array. It is chainable.