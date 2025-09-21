
function openSideNav(){
    document.getElementById("mysidenav").style.width = "250px";
}

function closeSideNav(){
    document.getElementById("mysidenav").style.width = "0";
}

function toggleNavbar(){
    var x = document.getElementById("nav-items");
    if(x.style.left === "-100%"){
        x.style.left = "0px";
    }
    else{
        x.style.left = "-100%";
    }
}
