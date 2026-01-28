// src/index.js

import "./styles/style.css";
import loadHome from "./initial-page-load";
import loadMenu from "./menu-page";
import loadAbout from "./about-page";

function clearContent() {
    const content = document.getElementById("content");
    content.innerHTML = "";
}

loadHome();

const homeBtn = document.getElementById("home");
const menuBtn = document.getElementById("menu");
const aboutBtn = document.getElementById("about");

homeBtn.addEventListener("click", () => { clearContent(); loadHome(); });
menuBtn.addEventListener("click", () => { clearContent(); loadMenu(); });
aboutBtn.addEventListener("click", () => { clearContent(); loadAbout(); });