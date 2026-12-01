const API = "http://localhost:3002/employees";
const container = document.getElementById("employees");
const message = document.getElementById("message");

function request(method, url, body, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open(method, url);
  if (body) xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = () => callback(xhr.status >= 200 && xhr.status < 300, xhr);
  xhr.onerror = () => callback(false, xhr);
  xhr.send(body ? JSON.stringify(body) : null);
}

function renderEmployees(list) {
  container.innerHTML = "";
  list.forEach(employee => {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `
      <div><strong></strong><div class="status-text"></div></div>
      <label class="switch" aria-label="Toggle employee status">
        <input type="checkbox" ${employee.status === "active" ? "checked" : ""}>
        <span class="track"></span>
      </label>`;
    row.querySelector("strong").textContent = employee.name;
    const statusText = row.querySelector(".status-text");
    const checkbox = row.querySelector("input");
    const setStatus = status => {
      statusText.innerHTML = "";
      const badge = document.createElement("span");
      badge.className = "pill " + status;
      badge.textContent = status.toUpperCase();
      statusText.appendChild(badge);
    };
    setStatus(employee.status);

    checkbox.addEventListener("change", () => {
      const oldStatus = employee.status;
      const newStatus = checkbox.checked ? "active" : "inactive";
      // Optimistic update: update the UI immediately.
      employee.status = newStatus;
      setStatus(newStatus);
      checkbox.disabled = true;
      message.textContent = "";
      request("PATCH", `${API}/${employee.id}`, { status: newStatus }, (ok) => {
        checkbox.disabled = false;
        if (!ok) {
          employee.status = oldStatus;
          checkbox.checked = oldStatus === "active";
          setStatus(oldStatus);
          message.className = "error";
          message.textContent = "Update failed. The previous status has been restored.";
        }
      });
    });
    container.appendChild(row);
  });
}

request("GET", API, null, (ok, xhr) => {
  if (!ok) {
    container.textContent = "Could not load employees. Start JSON Server on port 3002.";
    return;
  }
  try { renderEmployees(JSON.parse(xhr.responseText)); }
  catch { container.textContent = "Invalid employee data received."; }
});
