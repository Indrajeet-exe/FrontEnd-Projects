let menuBar = document.getElementById("menuBar");
let navMenu = document.getElementById("navMenu");
let dropDown = document.getElementsByClassName("dropdown");
let dropDownLink = document.getElementsByClassName("li.nav-dropdown-link");

function toggleSideNav() {
    menuBar.classList.toggle("cross");
    navMenu.classList.toggle("active");
    
    $(".nav-dropdown-link").each(function() {
        if($(this).hasClass("show")){
            $(this).children().toggleClass("show");  
            $(this).toggleClass("show");  
        }
    });    
}

$(document).ready(function () {
    $(".nav-dropdown-link").click(function () {
        // debugger;
        $(this).children().toggleClass("show");  
        $(this).toggleClass("show");
    });
});
