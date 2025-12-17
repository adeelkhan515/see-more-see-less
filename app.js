let paragraph = document.getElementById("paragraph");
let btn = document.getElementById("btn");

let fullText = `Lorem ipsum dolor sit amet consectetur adipisicing elit. 
Quasi animi iure eligendi vitae ea quam libero expedita praesentium rerum incidunt.`;

let shortText = fullText.slice(0, 30) + "...";


paragraph.innerHTML = shortText;

function expand() {
    if (btn.innerText.toLowerCase() === "see more") {
        paragraph.innerHTML = fullText;
        btn.innerText = "See Less";
    } else {
        paragraph.innerHTML = shortText;
        btn.innerText = "See More";
    }
}