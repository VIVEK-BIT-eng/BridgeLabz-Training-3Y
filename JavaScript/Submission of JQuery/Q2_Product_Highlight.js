// Q2 - Product Highlight
$(document).ready(function () {
    // Attribute selector: products carrying data-discount get a discount label.
    $(".product[data-discount]").each(function () {
        const percent = $(this).attr("data-discount");
        $(this).append(`<p class="discount-label">${percent}% discount</p>`);
    });

    // Click a product card to highlight it. Clicking its favorite button is handled separately.
    $(".product").on("click", function (event) {
        if ($(event.target).closest(".favorite").length) return;

        $(this).toggleClass("highlight");
        if ($(this).attr("data-stock") === "no") {
            alert($(this).find("h2").text() + " is currently out of stock.");
        }
    });

    // Hover reveals extra details and hides them when the pointer leaves.
    $(".product").hover(
        function () { $(this).find(".details").stop(true, true).slideDown(150); },
        function () { $(this).find(".details").stop(true, true).slideUp(150); }
    );

    // Favorite icon toggles its selected class and visual symbol.
    $(".favorite").on("click", function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
        $(this).text($(this).hasClass("selected") ? "♥" : "♡");
    });
});
