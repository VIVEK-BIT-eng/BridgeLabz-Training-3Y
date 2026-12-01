const API = "http://localhost:3005/timetable";
const daySelect = document.getElementById("day");
const schedule = document.getElementById("schedule");
const message = document.getElementById("message");

async function loadTimetable() {
  const day = daySelect.value;
  message.textContent = "Loading timetable...";
  schedule.innerHTML = "";
  try {
    const response = await fetch(`${API}?day=${encodeURIComponent(day)}`);
    if (!response.ok) throw new Error("Request failed");
    const classes = await response.json();
    message.textContent = "";
    if (!classes.length) {
      message.textContent = "No classes today.";
      return;
    }
    classes.forEach(item => {
      const row = document.createElement("article");
      row.className = "card";
      const subject = document.createElement("h3");
      subject.textContent = item.subject;
      const faculty = document.createElement("p");
      faculty.textContent = `Faculty: ${item.faculty}`;
      const time = document.createElement("p");
      time.textContent = `Time: ${item.time}`;
      row.append(subject, faculty, time);
      schedule.appendChild(row);
    });
    schedule.className = "grid";
  } catch (error) {
    message.className = "error";
    message.textContent = "Unable to load timetable. Check JSON Server on port 3005.";
  }
}
daySelect.addEventListener("change", loadTimetable);
loadTimetable();
