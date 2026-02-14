let num = [1, 2, 3, 5];

let maxVal = num.reduce((max, el) => {
  if (el > max) {
    return el;
  } else {
    return max;
  }
});

console.log(maxVal); // 5
