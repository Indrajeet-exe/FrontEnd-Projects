let menuBar = document.getElementById("menuBar");
let navMenu = document.getElementById("navMenu");
let dropDown = document.getElementsByClassName("dropdown");

function toggleSideNav() {
    menuBar.classList.toggle("cross");
    navMenu.classList.toggle("active");
}

$(document).ready(function () {
    $(".nav-dropdown-link").click(function () {
        $(this).children().toggleClass("show");  
        $(this).toggleClass("show");  
    });
});
