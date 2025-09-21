// let Dropdown = document.getElementById("dropDown");

// function toggleMenu() {
//     Dropdown.classList.toggle("active");
// }

// let Dropdown2 = document.getElementById("dropDown2");

// function togglediv() {
//     Dropdown2.classList.toggle("on");
// }



// $(document).ready(function(){
//     $(".nav-link").click(function(){
//         $(this).toggleClass("active");
//         $(".dropdown").toggleClass("show");
//     })
// });

$(document).ready(function () {
    $("#Tutorials").click(function () {
        $("#Tutorials").toggleClass("active")
        $("#TutorialsDropdown").toggleClass("show");

        $("#References").removeClass("active")
        $("#ReferencesDropdown").removeClass("show");
        $("#Exercises").removeClass("active")
        $("#ExercisesDropdown").removeClass("show");
        $("#Videos").removeClass("active")
    })
});

$(document).ready(function () {
    $("#References").click(function () {
        $("#References").toggleClass("active")
        $("#ReferencesDropdown").toggleClass("show");

        $("#Tutorials").removeClass("active")
        $("#TutorialsDropdown").removeClass("show");
        $("#Exercises").removeClass("active")
        $("#ExercisesDropdown").removeClass("show");
        $("#Videos").removeClass("active")
    })
});

$(document).ready(function () {
    $("#Exercises").click(function () {
        $("#Exercises").toggleClass("active")
        $("#ExercisesDropdown").toggleClass("show");

        $("#Tutorials").removeClass("active")
        $("#TutorialsDropdown").removeClass("show");
        $("#References").removeClass("active")
        $("#ReferencesDropdown").removeClass("show");
        $("#Videos").removeClass("active")
    })
});

$(document).ready(function () {
    $("#Videos").click(function () {
        $("#Videos").toggleClass("active")

        $("#Exercises").removeClass("active")
        $("#ExercisesDropdown").removeClass("show");
        $("#Tutorials").removeClass("active")
        $("#TutorialsDropdown").removeClass("show");
        $("#References").removeClass("active")
        $("#ReferencesDropdown").removeClass("show");
    })
});

$(document).ready(function () {
    $("#CrossIcon").click(function () {
        $("#Videos").removeClass("active")
        $("#Exercises").removeClass("active")
        $("#ExercisesDropdown").removeClass("show");
        $("#Tutorials").removeClass("active")
        $("#TutorialsDropdown").removeClass("show");
        $("#References").removeClass("active")
        $("#ReferencesDropdown").removeClass("show");
    })
});

$(document).ready(function () {
    $(".nav-menu-toggle").click(function () {
        if ($(".nav-items").css("display") == "block") {
            $(".nav-items").css("display", "none");
        }
        else
            $(".nav-items").css("display", "block");
        $("#ReferencesDropdown").removeClass("show");
        $("#Menu").toggleClass("active")
    })
})
