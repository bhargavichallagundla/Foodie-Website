
// Food Items
const foods = [
    {
        id: 1,
        name: "Cheese Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 2,
        name: "Chicken Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Pasta",
        price: 179,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        id: 4,
        name: "French Fries",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 5,
        name: "Chocolate Cake",
        price: 129,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 6,
        name: "Fresh Juice",
        price: 79,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];

// Display Food Items
function displayFoods(items) {
    const container = document.getElementById("food-container");

    if (items.length === 0) {
        container.innerHTML = "<p>No food items found.</p>";
        return;
    }

    container.innerHTML = items.map(food => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p class="price">₹${food.price}</p>
                <button class="add-btn"
                    onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join("");
}

// Add Food to Cart
function addToCart(id) {
    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
}

// Increase Quantity
function increaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    }

    updateCart();
}

// Decrease Quantity
function decreaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
    }

    updateCart();
}

// Remove Item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const countElement = document.getElementById("cart-count");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    } else {
        cartItems.innerHTML = cart.map(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            return `
                <div class="cart-item">
                    <div>
                        <h3>${item.name}</h3>
                        <p>₹${item.price} × ${item.quantity}</p>
                    </div>

                    <div class="quantity">
                        <button onclick="decreaseQuantity(${item.id})">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQuantity(${item.id})">+</button>
                    </div>

                    <button class="remove-btn"
                        onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>
            `;
        }).join("");
    }

    totalElement.textContent = total;
    countElement.textContent = count;

    localStorage.setItem("foodieCart", JSON.stringify(cart));
}

// Search Food
document.getElementById("search").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filteredFoods = foods.filter(food =>
        food.name.toLowerCase().includes(searchValue)
    );

    displayFoods(filteredFoods);
});

// Place Order
function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "🎉 Order placed successfully!\n" +
        "Your total amount is ₹" + total
    );

    cart = [];
    updateCart();
}

// Scroll to Cart
function scrollToCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// Initial Display
displayFoods(foods);
updateCart();
