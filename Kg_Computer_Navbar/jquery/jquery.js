
$(document).ready(function () {
    $('.happenings').click(function () {
        $(this).next('.sub-menu-of-side-nav').slideToggle();
        $(this).find('.dropdown').toggleClass('rotate');
    });
});


$(document).ready(function () {
    $('.open-nav-items').click(function(){
        // $('.nav-items').css("left", "0");
        $(this).find('.fa-caret-down').toggleClass('turn');
    })
});