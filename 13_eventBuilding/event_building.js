let div = document.querySelector("div");

// attach a click listener that logs when the div is clicked
if (div) {
    div.addEventListener("click", function(event) {
        console.log("Div was clicked", event);
        alert("You clicked the div!");
    });
} else {
    console.warn("No <div> element found to attach event listener");
}