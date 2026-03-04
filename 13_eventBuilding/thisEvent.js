let buttom = document.querySelector('button');
let h1 = document.querySelector('h1');
let h3 = document.querySelector('h3');
function changeColor() {
  console.dir(this.innertaText);
  this.style.backgroundColor = 'lightgreen';
}

buttom.addEventListener('click', changeColor);
h1.addEventListener('click', changeColor);
h3.addEventListener('click', changeColor);
// buttom.addEventListener('click', function() {
//     console.log(this);
// })


// buttom.addEventListener('click', function() {
//     console.log(this.innerText);
//     this.style.backgroundColor = 'lightgreen';
// })

// h1.addEventListener('click', function() {
//     console.log(this.innerText);
//     this.style.backgroundColor = 'lightgreen';
// })


// h3.addEventListener('click', function() {
//     console.log(this.innerText);
//     this.style.backgroundColor = 'lightgreen';
// })