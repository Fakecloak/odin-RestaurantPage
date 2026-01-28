import "./styles/about.css";

function loadabout() {
    const content = document.getElementById("content");

    const div1 = document.createElement("div");
    div1.classList.add("about-container");

    const about = document.createElement("h2");
    about.textContent = "About Us";

    const p = document.createElement("p");
    p.textContent = " This is the demo restaurant project where each tab is implemented as a separate module exporting a function that generates and appends DOM elements, while index.js handles tab-switching by clearing and reloading content via event listeners.";

    div1.appendChild(about);
    div1.appendChild(p);
    content.appendChild(div1);
}

export default loadabout;
