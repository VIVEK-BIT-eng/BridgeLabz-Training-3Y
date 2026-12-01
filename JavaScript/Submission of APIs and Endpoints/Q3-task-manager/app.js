const API = "http://localhost:3003/tasks";

function loadTasks() {
  const filter = $("#filter").val();
  const params = {};
  if (filter === "completed") params.completed = "true";
  else if (filter !== "all") params.priority = filter;

  $("#status").text("Loading tasks...");
  $("#tasks").empty();
  $.ajax({ url: API, method: "GET", data: params, dataType: "json" })
    .done(tasks => {
      $("#status").text("");
      if (!tasks.length) {
        $("#tasks").html('<p class="muted">No tasks found.</p>');
        return;
      }
      const list = $("<div>");
      tasks.forEach(task => {
        const row = $("<div>", { class: "row" });
        const left = $("<div>");
        const checkbox = $("<input>", { type: "checkbox", class: "task-check" }).prop("checked", task.completed);
        const title = $("<span>", { class: "task-title" + (task.completed ? " done" : "") }).text(" " + task.title);
        const priority = $("<span>", { class: "pill" }).text(task.priority.toUpperCase());
        left.append(checkbox, title);
        row.append(left, priority);
        checkbox.on("change", function () {
          const previous = task.completed;
          const next = this.checked;
          title.toggleClass("done", next);
          checkbox.prop("disabled", true);
          $.ajax({
            url: `${API}/${task.id}`, method: "PATCH",
            contentType: "application/json", data: JSON.stringify({ completed: next })
          }).fail(() => {
            checkbox.prop("checked", previous);
            title.toggleClass("done", previous);
            $("#status").text("Could not update task. Please try again.").addClass("error");
          }).always(() => checkbox.prop("disabled", false));
        });
        list.append(row);
      });
      $("#tasks").append(list);
    })
    .fail(() => $("#status").text("Unable to load tasks. Check JSON Server on port 3003.").addClass("error"));
}

$("#filter").on("change", loadTasks);
$(loadTasks);
