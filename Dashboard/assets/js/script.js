$(document).ready(function () {
    $("#sideBarToggler").click(function () {
        $("#sideBar").toggleClass("toggle");
        $("#sideBar").removeClass("toggle-sidebar");
        $(".main-section").removeClass("opacity");
    });
});

$(document).ready(function () {
    $("#tripleBar").click(function () {
        $("#sideBar").addClass("toggle-sidebar");
        $(".main-section").addClass("opacity");
    });
});

$(document).ready(function () {
    $("#darkMode").click(function () {
        $("#layoutWrapper").toggleClass("toggle-mode");
        $("#darkMode").toggleClass("fa-moon")
        $("#darkMode").toggleClass("fa-sun")
    });
});


$(document).ready(function () {
    $("#Flag").click(function () {
        $("#flagDropdown").toggleClass("toggle-dropdown")

        $("#shortcutsDropdown").removeClass("toggle-dropdown")
        $("#notificationDropdown").removeClass("toggle-dropdown")
        $("#userDropdown").removeClass("toggle-dropdown")
    })
});

$(document).ready(function () {
    $("#Shortcuts").click(function () {
        $("#shortcutsDropdown").toggleClass("toggle-dropdown")

        $("#flagDropdown").removeClass("toggle-dropdown")
        $("#notificationDropdown").removeClass("toggle-dropdown")
        $("#userDropdown").removeClass("toggle-dropdown")
    })
});

$(document).ready(function () {
    $("#Notification").click(function () {
        $("#notificationDropdown").toggleClass("toggle-dropdown")

        $("#flagDropdown").removeClass("toggle-dropdown")
        $("#shortcutsDropdown").removeClass("toggle-dropdown")
        $("#userDropdown").removeClass("toggle-dropdown")
    })
});

$(document).ready(function () {
    $("#User").click(function () {
        $("#userDropdown").toggleClass("toggle-dropdown")

        $("#flagDropdown").removeClass("toggle-dropdown")
        $("#shortcutsDropdown").removeClass("toggle-dropdown")
        $("#notificationDropdown").removeClass("toggle-dropdown")
    })
});

$(document).ready(function () {
    $(".side-bar-menu-ul-li").click(function () {
        if($(this).hasClass("toggle-sub-menu")){
            $(this).removeClass("toggle-sub-menu");
        }
        else if(!$(this).hasClass("toggle-sub-menu")){
            $(".side-bar-menu-ul-li").removeClass("toggle-sub-menu");
            $(this).addClass("toggle-sub-menu");
        }
    })
});

$(document).ready(function () {
    $(".sub-menu-ul-li").click(function () {
        if($(".side-bar-menu-ul-li").hasClass("toggle-sub-menu")){
            $(this).parent(".side-bar-menu-ul-li").addClass("toggle-sub-menu");
        }
        else if($(this).childern().hasClass("sub-menu-2")){
            $(this).toggleClass("toggle-sub-menu-2");
        }
    })
});

$(document).ready(function () {
    $(".side-bar-menu-ul-li-a").click(function () {
        if($(this).hasClass("active")){
            $(this).removeClass("active");
        }
        else if(!$(this).hasClass("active")){
            $(".side-bar-menu-ul-li-a").removeClass("active");
            $(this).addClass("active");
        }
    })
});

