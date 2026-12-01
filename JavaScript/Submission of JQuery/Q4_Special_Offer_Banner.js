// Q4 - Special Offer Banner
$(document).ready(function () {
    const $banners = $(".banner");

    // Hide and show all banners immediately.
    $("#hideBanners").on("click", function () { $banners.hide(); });
    $("#showBanners").on("click", function () { $banners.show(); });

    // Slide effects demonstrate jQuery slideUp() and slideDown().
    $("#slideUp").on("click", function () { $banners.stop(true, true).slideUp(400); });
    $("#slideDown").on("click", function () { $banners.stop(true, true).slideDown(400); });

    // Fade effects demonstrate jQuery fadeOut() and fadeIn().
    $("#fadeOut").on("click", function () { $banners.stop(true, true).fadeOut(600); });
    $("#fadeIn").on("click", function () { $banners.stop(true, true).fadeIn(600); });

    // Automatically rotate the visible banner every five seconds.
    // The interval is stored so it can be cleared if this page is extended later.
    let currentBanner = 0;
    $banners.hide().eq(currentBanner).show();

    setInterval(function () {
        $banners.eq(currentBanner).stop(true, true).fadeOut(500);
        currentBanner = (currentBanner + 1) % $banners.length;
        $banners.eq(currentBanner).stop(true, true).fadeIn(500);
    }, 5000);
});
