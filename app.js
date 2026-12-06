/*
 * UniDash customer website
 * This file controls the food menu, shopping basket and demo checkout.
 * Read the functions from top to bottom. Each function has one main job.
 */

// --------------------------------------------------
// 1. STARTER DATA AND SHARED VARIABLES
// --------------------------------------------------

/*
 * This is the sample menu shown the first time the website opens.
 * Later, menu changes are saved in the browser using localStorage.
 */
const starterFoods = [
    {
        id: 1,
        name: "The Classic Smash",
        category: "Burgers",
        description: "Double smash patty, cheddar, pickles & house sauce.",
        price: 450,
        tag: "STUDENT FAVOURITE",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "Pizza",
        description: "Cheesy pepperoni pizza with a crisp golden base.",
        price: 850,
        tag: "GOOD TO SHARE",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 3,
        name: "Chicken & Fries",
        category: "Meals",
        description: "Crispy chicken, seasoned fries and a fresh dip.",
        price: 550,
        tag: "CAMPUS CLASSIC",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 4,
        name: "Beef Pilau",
        category: "Meals",
        description: "Fragrant spiced rice served with tender beef.",
        price: 350,
        tag: "LOCAL COMFORT",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 5,
        name: "Chapati & Beef Stew",
        category: "Meals",
        description: "Soft chapati with rich, slow-cooked beef stew.",
        price: 300,
        tag: "FILLING & FRESH",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 6,
        name: "Loaded Fries",
        category: "Snacks",
        description: "Golden fries topped with cheese and a little kick.",
        price: 280,
        tag: "QUICK BITE",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 7,
        name: "Fresh Mango Smoothie",
        category: "Drinks",
        description: "Cold, creamy mango blended fresh to order.",
        price: 200,
        tag: "FRESH PICK",
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 8,
        name: "Grilled Chicken Wrap",
        category: "Snacks",
        description: "Grilled chicken, crunchy greens and creamy dressing.",
        price: 380,
        tag: "ON THE GO",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 9,
        name: "Chocolate Pancakes",
        category: "Snacks",
        description: "Fluffy pancakes with chocolate drizzle.",
        price: 320,
        tag: "SWEET BREAK",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 10,
        name: "Iced Coffee",
        category: "Drinks",
        description: "Smooth chilled coffee for your late study session.",
        price: 220,
        tag: "STUDY FUEL",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 11,
        name: "Veggie Garden Pizza",
        category: "Pizza",
        description: "Bell peppers, olives, mushrooms and mozzarella.",
        price: 750,
        tag: "MEAT FREE",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80",
        available: true
    },
    {
        id: 12,
        name: "Beef Burger & Soda",
        category: "Burgers",
        description: "Juicy beef burger with a chilled soda.",
        price: 520,
        tag: "COMBO DEAL",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=700&q=80",
        available: true
    }
];

/*
 * These variables hold the information currently being used by the page.
 * 'foods' is the menu, 'cart' is the basket, and 'activeCategory' is the filter.
 */
let foods = loadData("ud_foods", starterFoods);
let cart = loadData("ud_cart", {});
let activeCategory = "All";

// --------------------------------------------------
// 2. SMALL HELPER FUNCTIONS
// --------------------------------------------------

/*
 * Finds an HTML element using its ID.
 * Example: getElement("foodGrid") finds the element with id="foodGrid".
 */
function getElement(id) {
    return document.getElementById(id);
}

/*
 * Converts a number into Kenyan Shillings.
 * Example: formatMoney(450) returns "KES 450".
 */
function formatMoney(amount) {
    return "KES " + Number(amount).toLocaleString("en-KE");
}

/*
 * Reads saved information from the browser.
 * If nothing has been saved yet, it returns the default information supplied.
 */
function loadData(key, defaultValue) {
    const savedValue = localStorage.getItem(key);

    if (savedValue === null) {
        return defaultValue;
    }

    try {
        return JSON.parse(savedValue);
    } catch (error) {
        console.error("Could not read saved data:", error);
        return defaultValue;
    }
}

/*
 * Saves the current menu and basket in the browser.
 * localStorage keeps this information after the page is refreshed.
 */
function saveData() {
    localStorage.setItem("ud_foods", JSON.stringify(foods));
    localStorage.setItem("ud_cart", JSON.stringify(cart));
}

/*
 * Replaces special HTML characters in text before displaying it.
 * This helps prevent user-entered text from being treated as HTML code.
 */
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

// --------------------------------------------------
// 3. FOOD MENU FUNCTIONS
// --------------------------------------------------

/*
 * Displays food cards on the page.
 * It first checks the selected category and the text typed into the search box.
 */
function displayFoods() {
    const searchText = getElement("searchInput").value.toLowerCase();

    const matchingFoods = foods.filter(function (food) {
        const matchesCategory =
            activeCategory === "All" || food.category === activeCategory;

        const searchableText =
            (food.name + " " + food.description).toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        return matchesCategory && matchesSearch;
    });

    const foodGrid = getElement("foodGrid");

    if (matchingFoods.length === 0) {
        foodGrid.innerHTML = "<p>No meals found. Try another search.</p>";
        return;
    }

    foodGrid.innerHTML = matchingFoods.map(function (food) {
        const availabilityLabel = food.available ? food.tag : "SOLD OUT";
        const disabledAttribute = food.available ? "" : "disabled";

        return `
            <article class="food-card ${food.available ? "" : "unavailable"}">
                <div class="food-image">
                    <img src="${escapeHTML(food.image)}" alt="${escapeHTML(food.name)}" loading="lazy">
                    <span class="food-tag">${escapeHTML(availabilityLabel)}</span>
                </div>

                <div class="food-info">
                    <h3>${escapeHTML(food.name)}</h3>
                    <p>${escapeHTML(food.description)}</p>

                    <div class="food-meta">
                        <b class="food-price">${formatMoney(food.price)}</b>
                        <button
                            class="add-btn"
                            data-action="add"
                            data-food-id="${food.id}"
                            ${disabledAttribute}
                            aria-label="Add ${escapeHTML(food.name)} to basket"
                        >+</button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

/*
 * Changes the active category when a category button is clicked.
 * The active button is highlighted and the food menu is refreshed.
 */
function selectCategory(category, clickedButton) {
    activeCategory = category;

    document.querySelectorAll(".filters button").forEach(function (button) {
        button.classList.remove("active");
    });

    clickedButton.classList.add("active");
    displayFoods();
}

// --------------------------------------------------
// 4. SHOPPING BASKET FUNCTIONS
// --------------------------------------------------

/*
 * Adds one unit of a food item to the basket.
 * If the item is already there, its quantity increases by one.
 */
function addToCart(foodId) {
    const selectedFood = foods.find(function (food) {
        return food.id === foodId;
    });

    if (!selectedFood || !selectedFood.available) {
        return;
    }

    if (cart[foodId] === undefined) {
        cart[foodId] = 1;
    } else {
        cart[foodId] = cart[foodId] + 1;
    }

    saveData();
    displayCart();
    openCart();
}

/*
 * Changes the quantity of an item in the basket.
 * A negative change reduces the quantity; a positive change increases it.
 */
function changeQuantity(foodId, change) {
    if (cart[foodId] === undefined) {
        return;
    }

    cart[foodId] = cart[foodId] + change;

    if (cart[foodId] <= 0) {
        delete cart[foodId];
    }

    saveData();
    displayCart();
}

/*
 * Calculates the basket subtotal, delivery fee and final total.
 * The delivery fee is KES 80 whenever the basket contains food.
 */
function calculateTotals() {
    let subtotal = 0;
    let itemCount = 0;

    Object.keys(cart).forEach(function (foodId) {
        const food = foods.find(function (item) {
            return item.id === Number(foodId);
        });

        const quantity = cart[foodId];

        if (food) {
            subtotal = subtotal + (food.price * quantity);
            itemCount = itemCount + quantity;
        }
    });

    const deliveryFee = itemCount > 0 ? 80 : 0;
    const total = subtotal + deliveryFee;

    return {
        subtotal: subtotal,
        itemCount: itemCount,
        deliveryFee: deliveryFee,
        total: total
    };
}

/*
 * Draws the current basket items and updates all the displayed totals.
 */
function displayCart() {
    const totals = calculateTotals();

    getElement("cartCount").textContent = totals.itemCount;
    getElement("subtotal").textContent = formatMoney(totals.subtotal);
    getElement("deliveryFee").textContent = formatMoney(totals.deliveryFee);
    getElement("total").textContent = formatMoney(totals.total);
    getElement("checkoutTotal").textContent = formatMoney(totals.total);

    const cartItems = getElement("cartItems");
    const foodIds = Object.keys(cart);

    if (foodIds.length === 0) {
        cartItems.innerHTML =
            '<div class="empty-cart">Your basket is waiting for something delicious.</div>';
        return;
    }

    cartItems.innerHTML = foodIds.map(function (foodId) {
        const food = foods.find(function (item) {
            return item.id === Number(foodId);
        });

        if (!food) {
            return "";
        }

        const quantity = cart[foodId];

        return `
            <div class="cart-row">
                <img src="${escapeHTML(food.image)}" alt="${escapeHTML(food.name)}">

                <div>
                    <b>${escapeHTML(food.name)}</b>
                    <small>${formatMoney(food.price)} each</small>

                    <div class="qty">
                        <button data-action="decrease" data-food-id="${food.id}" aria-label="Remove one">−</button>
                        <span>${quantity}</span>
                        <button data-action="increase" data-food-id="${food.id}" aria-label="Add one">+</button>
                    </div>
                </div>

                <strong>${formatMoney(food.price * quantity)}</strong>
            </div>
        `;
    }).join("");
}

/*
 * Opens the basket drawer and darkens the background behind it.
 */
function openCart() {
    getElement("cartDrawer").classList.add("open");
    getElement("overlay").classList.add("show");
}

/*
 * Closes the basket drawer and removes the background overlay.
 */
function closeCart() {
    getElement("cartDrawer").classList.remove("open");
    getElement("overlay").classList.remove("show");
}

// --------------------------------------------------
// 5. MODAL WINDOW FUNCTIONS
// --------------------------------------------------

/*
 * Opens a modal window by using the ID of the modal.
 * Example: openModal("checkoutModal") opens the checkout form.
 */
function openModal(modalId) {
    closeCart();
    getElement(modalId).classList.add("show");
    getElement("overlay").classList.add("show");
}

/*
 * Closes all modal windows and removes the background overlay.
 */
function closeModals() {
    document.querySelectorAll(".modal").forEach(function (modal) {
        modal.classList.remove("show");
    });

    getElement("overlay").classList.remove("show");
}

/*
 * Closes both the basket and any open modal.
 * This is used when the user clicks the dark background.
 */
function closeAllPanels() {
    closeCart();
    closeModals();
}

// --------------------------------------------------
// 6. CAMPUS LOCATION FUNCTION
// --------------------------------------------------

/*
 * Saves the delivery area entered by the visitor.
 * This is a simple label only; it does not access GPS or a live map.
 */
function updateCampusLocation() {
    const campusInput = getElement("campusInput");
    const newLocation = campusInput.value.trim();

    if (newLocation === "") {
        return;
    }

    getElement("locationLabel").textContent = newLocation;
    localStorage.setItem("ud_campus", newLocation);
}

/*
 * Loads the previously saved campus label when the page opens.
 */
function displaySavedCampusLocation() {
    const savedLocation = localStorage.getItem("ud_campus");

    if (savedLocation) {
        getElement("locationLabel").textContent = savedLocation;
    }
}

// --------------------------------------------------
// 7. CHECKOUT AND ORDER FUNCTIONS
// --------------------------------------------------

/*
 * Creates an order object from the checkout form and the current basket.
 * The order is saved in this browser only; no payment is taken.
 */
function createOrder(formData) {
    const totals = calculateTotals();

    const orderItems = Object.keys(cart).map(function (foodId) {
        const food = foods.find(function (item) {
            return item.id === Number(foodId);
        });

        return {
            name: food.name,
            price: food.price,
            quantity: cart[foodId]
        };
    });

    return {
        id: "UD" + Date.now().toString().slice(-7),
        date: new Date().toISOString(),
        customer: formData.get("name"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        notes: formData.get("notes"),
        items: orderItems,
        subtotal: totals.subtotal,
        delivery: totals.deliveryFee,
        total: totals.total,
        status: "Received"
    };
}

/*
 * Saves a new order at the beginning of the saved orders list.
 */
function saveOrder(order) {
    const orders = loadData("ud_orders", []);

    orders.unshift(order);
    localStorage.setItem("ud_orders", JSON.stringify(orders));
}

/*
 * Handles the checkout form after the visitor submits it.
 * It saves the order, empties the basket and displays a confirmation message.
 */
function handleCheckout(event) {
    event.preventDefault();

    if (calculateTotals().itemCount === 0) {
        alert("Please add food to your basket before checking out.");
        return;
    }

    const formData = new FormData(event.target);
    const newOrder = createOrder(formData);

    saveOrder(newOrder);

    cart = {};
    saveData();
    displayCart();

    event.target.reset();
    closeModals();

    getElement("successText").textContent =
        "Order " + newOrder.id + " has been saved on this device. Your demo total is " +
        formatMoney(newOrder.total) + ".";

    openModal("successModal");
}

// --------------------------------------------------
// 8. EVENT LISTENERS
// --------------------------------------------------

/*
 * Connects the category buttons to the category selection function.
 */
function setUpCategoryButtons() {
    document.querySelectorAll(".filters button").forEach(function (button) {
        button.addEventListener("click", function () {
            selectCategory(button.dataset.filter, button);
        });
    });
}

/*
 * Uses event delegation for the Add and quantity buttons.
 * Event delegation means one listener can handle buttons created later by JavaScript.
 */
function setUpFoodAndCartButtons() {
    getElement("foodGrid").addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action='add']");

        if (button) {
            addToCart(Number(button.dataset.foodId));
        }
    });

    getElement("cartItems").addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const foodId = Number(button.dataset.foodId);

        if (button.dataset.action === "increase") {
            changeQuantity(foodId, 1);
        }

        if (button.dataset.action === "decrease") {
            changeQuantity(foodId, -1);
        }
    });
}

/*
 * Connects the search box, checkout form, profile button and drawer controls.
 */
function setUpPageButtons() {
    getElement("searchInput").addEventListener("input", displayFoods);
    getElement("cartOpen").addEventListener("click", openCart);
    getElement("cartClose").addEventListener("click", closeCart);
    getElement("checkoutBtn").addEventListener("click", function () {
        if (calculateTotals().itemCount > 0) {
            openModal("checkoutModal");
        }
    });

    getElement("profileBtn").addEventListener("click", function () {
        openModal("profileModal");
    });

    getElement("setCampus").addEventListener("click", updateCampusLocation);
    getElement("checkoutForm").addEventListener("submit", handleCheckout);

    document.querySelectorAll("[data-close]").forEach(function (button) {
        button.addEventListener("click", closeModals);
    });

    getElement("overlay").addEventListener("click", closeAllPanels);
}

/*
 * Starts the customer website.
 * This function runs once after the browser has loaded the HTML document.
 */
function initializeWebsite() {
    setUpCategoryButtons();
    setUpFoodAndCartButtons();
    setUpPageButtons();

    displaySavedCampusLocation();
    displayFoods();
    displayCart();
}

// Start the website after the HTML has loaded.
document.addEventListener("DOMContentLoaded", initializeWebsite);
