const BASE = "http://localhost:3004";
const dashboard = document.getElementById("dashboard");
const warning = document.getElementById("warning");

async function loadDashboard() {
  warning.textContent = "";
  dashboard.innerHTML = '<div class="card"><div class="skeleton"></div></div>'.repeat(3);
  try {
    // Promise.all starts all three requests without waiting for one another.
    const responses = await Promise.all([
      fetch(`${BASE}/users`), fetch(`${BASE}/orders`), fetch(`${BASE}/products`)
    ]);
    if (responses.some(response => !response.ok)) throw new Error("One or more API requests failed");
    const [users, orders, products] = await Promise.all(responses.map(response => response.json()));
    dashboard.innerHTML = `
      <article class="card"><p class="muted">Total Users</p><h2>${users.length}</h2></article>
      <article class="card"><p class="muted">Total Orders</p><h2>${orders.length}</h2></article>
      <article class="card"><p class="muted">Total Products</p><h2>${products.length}</h2></article>`;
  } catch (error) {
    warning.textContent = "Some data could not be loaded.";
    dashboard.innerHTML = '<article class="card"><p>Dashboard data is unavailable. Check JSON Server on port 3004.</p></article>';
  }
}
document.getElementById("reload").addEventListener("click", loadDashboard);
loadDashboard();
