// Q5 - Team Members Directory
$(document).ready(function () {
    // Clicking a manager highlights all direct reports in that manager's reports container.
    $(".manager").on("click", function (event) {
        // Ignore clicks bubbling up from nested report cards.
        if ($(event.target).closest(".report").length) return;
        $(this).children(".reports").children(".report").toggleClass("highlight");
    });

    // .next() selects the contact paragraph immediately after the employee name.
    $(".member-name").on("mouseenter", function () {
        $(this).next(".contact").stop(true, true).slideDown(150);
    }).on("mouseleave", function () {
        $(this).next(".contact").stop(true, true).slideUp(150);
    });

    // .children() selects the direct member cards belonging to the clicked department.
    $(".department-title").on("click", function () {
        const $department = $(this).parent(".department");
        $department.toggleClass("active");
        $department.children(".member").toggleClass("highlight");
    });

    // Select one random employee and highlight that employee's sibling employees.
    $("#randomEmployee").on("click", function () {
        $(".member").removeClass("highlight");
        const $employees = $(".report");
        const randomIndex = Math.floor(Math.random() * $employees.length);
        const $chosen = $employees.eq(randomIndex);
        $chosen.siblings(".report").addClass("highlight");
        $chosen.addClass("highlight");
    });

    // .parent() finds the team wrapper; .find() selects every member below it.
    // Collapse hides all members; expanding shows them again.
    let isCollapsed = false;
    $("#toggleTeam").on("click", function () {
        const $team = $("#team").parent();
        if (!isCollapsed) {
            $team.find(".member").hide();
            $(this).text("Expand Team");
        } else {
            $team.find(".member").show();
            $(this).text("Collapse Team");
        }
        isCollapsed = !isCollapsed;
    });
});
