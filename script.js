const products = [
  {
    name: "Wireless Headphones",
    category: "electronics",
    price: "$120",
    image:
      "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
  },
  {
    name: "Sports Shoes",
    category: "sports",
    price: "$90",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    name: "Smart Watch",
    category: "electronics",
    price: "$150",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    name: "Jacket",
    category: "fashion",
    price: "$70",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    name: "Football",
    category: "sports",
    price: "$40",
    image:
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974"
  },
  {
    name: "T-Shirt",
    category: "fashion",
    price: "$25",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
  }
];

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function displayProducts(items) {
  productContainer.innerHTML = "";

  if (items.length === 0) {
    productContainer.innerHTML = "<h2>No Products Found</h2>";
    return;
  }

  items.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p class="price">${product.price}</p>
    `;

    productContainer.appendChild(card);
  });
}

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

displayProducts(products);