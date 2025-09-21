let mainNavLinks = document.getElementById("mainNavLinks");

function showNav() {
    mainNavLinks.style.right = "0";
}

function hideNav() {
    mainNavLinks.style.right = "-100%";
}

function toggleDropDown(x) {
    x.classList.toggle("active");
    var icon = x.childNodes[0].childNodes[1];
    console.log(icon)
    icon.classList.toggle("fa-plus");
    icon.classList.toggle("fa-minus");
}
