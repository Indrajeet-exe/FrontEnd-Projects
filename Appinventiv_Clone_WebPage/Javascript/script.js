window.addEventListener("scroll",function(){
    var navbar = this.document.querySelector("nav");
    navbar.classList.toggle("scroll-nav", this.window.scrollY > 0)
})

// var btn = document.getElementsByClassName('c-t-btn');
// var div = document.getElementsByClassName('d-card');
// var l = 0;
// btn[1].onclick = ()=>{
//     l++;
//     for(var i of div)
//     {
//         if(l==0){i.style.left = "0px";}
//         if(l==1){i.style.left = "-200px";}
//         if(l==2){i.style.left = "-400px";}
//         if(l==3){i.style.left = "-600px";}
//         if(l==4){i.style.left = "-800px";}
//         if(l>4){l=4;}
//     }
// }