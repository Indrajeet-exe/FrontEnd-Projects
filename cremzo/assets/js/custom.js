// Silder Js
$('#banner-silder').owlCarousel({
    loop:true,
    margin:10,
    autoplay:true,
    autoplayTimeout:6000,
    nav:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:1
        }
    }
})

// work Silder Js
$('#team-silders').owlCarousel({
     stagePadding: 300,
    loop:true,
    margin:10,
    autoplay:true,
    autoplayTimeout:6000,
    center: true,
    navText: ['<img src="assets/images/slider-arrow-white.png"/>', '<img src="assets/images/slider-arrow-white.png"/>'],
    nav:true,
    responsive:{
        0:{
            items:1,
            stagePadding: 0
        },
        600:{
            items:1,
            stagePadding: 0
        },
        1000:{
            items:1
        }
    }
})


// logo Silder Js
$('#partner-logo').owlCarousel({
    loop:true,
    margin:20,
    autoplay:true,
    autoplayTimeout:6000,
    navText: ['<img src="assets/images/slider-arrow.png"/>', '<img src="assets/images/slider-arrow.png"/>'],
    nav:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:2
        },
        1000:{
            items:5
        }
    }
})

// sticky header
 $(window).scroll(function () {
    $(this).scrollTop() > 120 ? $(".header").addClass("sticky") : $(".header").removeClass("sticky")
})

// ===== Scroll to Top ==== 
$(window).scroll(function () {
    $(this).scrollTop() >= 50 ? $("#back-to-top").fadeIn(30) : $("#back-to-top").fadeOut(30)
}), $("#back-to-top").click(function () {
    $("body,html").animate({
        scrollTop: 0
    }, 500)
})

$('.dropdown').hover(function(){ 
  $('.dropdown-toggle', this).trigger('click'); 
});