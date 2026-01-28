import foodImage from "./images/1.jpg";
import "./styles/home.css";

function loadHome() {

    const content = document.getElementById("content");

    const header1 = document.createElement("h2");
    header1.textContent = "welcome to odin restaurant";

    const img = document.createElement("img");
    img.src = foodImage;
    img.alt = "food image";

    const para = document.createElement("p");
    para.textContent = "we serve the best food in the world";


    content.appendChild(header1);
    content.appendChild(img);
    content.appendChild(para);
}

export default loadHome;
