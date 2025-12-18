let allProducts = [];

/**
 * Load products from API
 */
async function loadProducts() {
  const response = await fetch("/api/products");
  allProducts = await response.json();
  renderProducts(allProducts);
}

/**
 * Render products to UI
 */
function renderProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.setAttribute("data-testid", `product-${product.id}`);

    div.innerHTML = `
      <h2>${product.name}</h2>
      <p class="category">${product.category}</p>
      <p class="price">$${product.price.toFixed(2)}</p>
      <button
        data-testid="add-to-cart-${product.id}"
        onclick="addToCart('${product.name}', ${product.price})">
        Add to Cart
      </button>
    `;

    container.appendChild(div);
  });
}

/**
 * Apply search + category filters
 */
function applyFilters() {
  const searchValue = document
    .getElementById("searchInput")
    .value.toLowerCase();

  const selectedCategory =
    document.getElementById("categoryFilter").value;

  let filteredProducts = allProducts;

  // Category filter
  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      product => product.category === selectedCategory
    );
  }

  // Search filter
  if (searchValue) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchValue)
    );
  }

  renderProducts(filteredProducts);
}

/**
 * Add item to cart
 */
async function addToCart(name, price) {
  await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price })
  });

  alert(`${name} added to cart`);
}

/**
 * Event listeners
 */
document.getElementById("searchInput")
  .addEventListener("input", applyFilters);

document.getElementById("categoryFilter")
  .addEventListener("change", applyFilters);

// Initial load
loadProducts();
