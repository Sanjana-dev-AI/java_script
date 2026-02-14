let arr=[1,2,3];
function print(el){
  console.log(el);
}
arr.forEach(print); // forEach method is used to iterate over the array and call the callback function for each element in the array.
// forEach method does not return anything and it is not chainable. It is used to perform side effects on each element of the array.