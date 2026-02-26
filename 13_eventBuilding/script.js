let btn = document.getElementById("colorButton");

function getRandomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

btn.addEventListener("click", function () {

    let randomColor = getRandomColor();

    // Change div background
    document.querySelector("div").style.backgroundColor = randomColor;

    // Change heading text
    let h1 = document.querySelector("h1");
    h1.innerText = `Your new color is ${randomColor}`;

    console.log("Color changed to", randomColor);
});