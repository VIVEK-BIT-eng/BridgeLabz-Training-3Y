const API = "http://localhost:3001/products";
let requestTimer;

function renderProducts(products) {
  const $results = $("#results").empty();
  if (!products.length) {
    $results.html('<p class="muted">No products found</p>');
    return;
  }
  products.forEach(product => {
    const image = product.image || "https://placehold.co/300x200?text=No+Image";
    $results.append(`
      <article class="card">
        <img class="product" src="${image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <strong>₹${Number(product.price).toLocaleString("en-IN")}</strong>
      </article>`);
  });
}

function searchProducts(value) {
  $("#loading").prop("hidden", false);
  $.ajax({
    url: API,
    method: "GET",
    data: { q: value },
    dataType: "json"
  }).done(renderProducts)
    .fail(() => $("#results").html('<p class="error">Unable to load products. Check that JSON Server is running on port 3001.</p>'))
    .always(() => $("#loading").prop("hidden", true));
}

$("#search").on("input", function () {
  clearTimeout(requestTimer);
  const value = $(this).val().trim();
  requestTimer = setTimeout(() => searchProducts(value), 180);
});

$(function () { searchProducts(""); });
