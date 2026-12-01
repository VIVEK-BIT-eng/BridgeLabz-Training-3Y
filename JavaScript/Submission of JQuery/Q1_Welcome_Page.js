// Q1 - Welcome Page Greeting
$(document).ready(function () {
    // Choose a greeting based on the visitor's local hour.
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning! Welcome to our website.";
    } else if (hour < 17) {
        greeting = "Good afternoon! Welcome to our website.";
    } else {
        greeting = "Good evening! Welcome to our website.";
    }

    $("#greeting").text(greeting);

    // Clicking the greeting displays an alert. Keyboard activation is supported too.
    $("#greeting").on("click keypress", function (event) {
        if (event.type === "click" || event.key === "Enter" || event.key === " ") {
            alert("Thanks for visiting! Have a wonderful day.");
        }
    });

    const quotes = [
        "Believe in yourself and keep moving forward.",
        "Small steps every day lead to big results.",
        "Your effort today builds your success tomorrow.",
        "Stay curious, stay focused, and never give up.",
        "Make today a little better than yesterday."
    ];
    let quoteIndex = 0;

    // Change Greeting cycles through motivational quotes.
    $("#changeGreeting").on("click", function () {
        $("#greeting").text(quotes[quoteIndex]);
        quoteIndex = (quoteIndex + 1) % quotes.length;
    });

    // Toggle the welcome paragraph without removing it from the page.
    $("#toggleWelcome").on("click", function () {
        $("#welcomeMessage").toggle();
        $(this).text($("#welcomeMessage").is(":visible") ? "Hide Welcome Message" : "Show Welcome Message");
    });
});
