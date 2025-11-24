// Product list (fashion items)
const products = [
    { name: "T-Shirt", price: 19.99 },
    { name: "Jacket", price: 49.99 },
    { name: "Jeans", price: 39.99 },
    { name: "Sneakers", price: 59.99 }
];

// Flag to check discount applied or not
let discountApplied = false;

// Function to display products
function displayProducts() {
    const list = document.getElementById("product-list");
    list.innerHTML = "";

    products.forEach(product => {
        const li = document.createElement("li");
        li.classList.add("product-item");

        // Price view logic
        let priceHTML = `<span class="price">$${product.price.toFixed(2)}</span>`;

        li.innerHTML = `
            <div><strong>${product.name}</strong></div>
            <div>${priceHTML}</div>
        `;

        list.appendChild(li);
    });
}

// Apply 10% discount ONLY when button is clicked
function applyDiscount() {
    if (discountApplied) {
        alert("Discount already applied!");
        return;
    }

    products.forEach(product => {
        if (product.name.toLowerCase() === "jacket") {
            product.price = product.price * 0.9; // Apply 10% off on Jacket
        }
    });

    discountApplied = true;
    displayProducts();
}

// Display products initially (without discount)
displayProducts();
