import "./styles/menu.css";

function loadmenu() {
    const content = document.getElementById("content");

    const div1 = document.createElement("div");
    div1.classList.add("menu-container");

    const menu = document.createElement("h2");
    menu.textContent = "Cafe Menu Items";

    const ul = document.createElement("ul");
    const items = ["pizza", "pasta", "burger", "fries", "coke", "water", "juice", "tea", "coffee", "cake", "ice cream", "salad", "soup", "sandwich", "wrap", "omelette", "pancakes", "waffles", "croissant", "muffin", "donut", "cookie", "brownie", "pie", "tart"];
    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });

    div1.appendChild(menu);
    div1.appendChild(ul);
    content.appendChild(div1);
}

export default loadmenu;