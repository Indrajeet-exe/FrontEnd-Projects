let subMenu = document.getElementById("subMenu");

function toggleMenu() {
    subMenu.classList.toggle("open-menu");
}

let navLinks = document.getElementById("navLinks");
let menuBar = document.getElementById("menuBar");

function toggleNav(){
    navLinks.classList.toggle("active");
    menuBar.classList.toggle("active");
}