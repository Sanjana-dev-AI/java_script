// rest allow a function to take an indefinite num of arguments and bundle them in an array
function sum(...args){
  for(let i=0;i<args.length;i++){
    console.log(" you give up",args[i]);
  }
}
sum(1,2,3,4,5);
function sum(){
  console.log(arguments);
  console.log(typeof arguments);
  console.log(arguments.length);
  console.log(arguments[0]);
  console.log(arguments[1]);
}
