function sums(n){
  sum=0
  for(let i=1;i<=n;i++){
      sum=sum+i;
  }
  return sum;
}
let res=sums(5);
console.log(res);