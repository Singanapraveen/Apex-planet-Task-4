const products = [
  {
    name: "Laptop",
    category: "Electronics",
    price: 55000
  },
  {
    name: "Smartphone",
    category: "Electronics",
    price: 20000
  },
  {
    name: "T-Shirt",
    category: "Fashion",
    price: 800
  },
  {
    name: "Jeans",
    category: "Fashion",
    price: 1500
  },
  {
    name: "JavaScript Book",
    category: "Books",
    price: 500
  }
];

const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

function displayProducts(items) {
  productContainer.innerHTML = "";

  items.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");

    productDiv.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: ₹${product.price}</p>
    `;

    productContainer.appendChild(productDiv);
  });
}

function filterAndSort() {
  let filteredProducts = [...products];

  const selectedCategory = categoryFilter.value;

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      product => product.category === selectedCategory
    );
  }

  if (sortPrice.value === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortPrice.value === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  displayProducts(filteredProducts);
}

categoryFilter.addEventListener("change", filterAndSort);
sortPrice.addEventListener("change", filterAndSort);

displayProducts(products);