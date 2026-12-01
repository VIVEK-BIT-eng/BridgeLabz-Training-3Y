// Q3 - Interactive FAQ
$(document).ready(function () {
    // Clicking a question opens or closes only its own answer.
    $(".question").on("click", function () {
        $(this).next(".answer").stop(true, true).slideToggle();
    });

    // Hover changes the question color; mouse leave restores the original color.
    $(".question").hover(
        function () { $(this).css("color", "#d35400"); },
        function () { $(this).css("color", "#234"); }
    );

    // Double-click any question to close every answer.
    $(".question").on("dblclick", function () {
        $(".answer").stop(true, true).slideUp();
    });

    // Focus on an answer input highlights its parent FAQ question.
    $(".answer input").on("focus", function () {
        $(this).closest(".faq-item").find(".question").css("background-color", "#fff0b3");
    });

    // Blur removes the highlight from that parent question.
    $(".answer input").on("blur", function () {
        $(this).closest(".faq-item").find(".question").css("background-color", "");
    });
});
