/*
 * UniDash management portal
 * This file lets a manager maintain the sample menu and update demo orders.
 * Changes are stored in this browser only.
 */

// --------------------------------------------------
// 1. SHARED DATA
// --------------------------------------------------

const defaultFoods = [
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
        description: "Cheesy pepperoni pizza.",
        price: 850,
        tag: "GOOD TO SHARE",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80",
        available: true
    }
];

let foods = loadData("ud_foods", defaultFoods);
let orders = loadData("ud_orders", []);

// --------------------------------------------------
// 2. HELPER FUNCTIONS
// --------------------------------------------------

/*
 * Finds an HTML element by its ID.
 */
function getElement(id) {
    return document.getElementById(id);
}

/*
 * Formats a number as Kenyan Shillings for the dashboard.
 */
function formatMoney(amount) {
    return "KES " + Number(amount).toLocaleString("en-KE");
}

/*
 * Loads saved data from localStorage.
 * If the browser has no saved data, the supplied default value is returned.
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
 * Saves both the menu and orders to the browser.
 */
function saveData() {
    localStorage.setItem("ud_foods", JSON.stringify(foods));
    localStorage.setItem("ud_orders", JSON.stringify(orders));
}

/*
 * Escapes text before placing it inside an HTML template.
 * This is important because managers can enter their own food descriptions.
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
// 3. DASHBOARD SUMMARY
// --------------------------------------------------

/*
 * Updates the four summary cards at the top of the dashboard.
 */
function displayDashboardSummary() {
    const availableFoods = foods.filter(function (food) {
        return food.available;
    });

    const totalSales = orders.reduce(function (sum, order) {
        return sum + Number(order.total);
    }, 0);

    getElement("statFoods").textContent = foods.length;
    getElement("statAvailable").textContent = availableFoods.length;
    getElement("statOrders").textContent = orders.length;
    getElement("statSales").textContent = formatMoney(totalSales);
}

// --------------------------------------------------
// 4. FOOD MENU MANAGEMENT
// --------------------------------------------------

/*
 * Displays all menu items in the management portal.
 * Each item has buttons for editing, pausing or deleting it.
 */
function displayAdminFoods() {
    const foodList = getElement("adminFoods");

    if (foods.length === 0) {
        foodList.innerHTML =
            '<div class="admin-empty">There are no menu items yet. Add your first food item.</div>';
        return;
    }

    foodList.innerHTML = foods.map(function (food) {
        const availabilityText = food.available ? "Available" : "Sold out";
        const toggleText = food.available ? "Pause" : "Enable";

        return `
            <div class="admin-food">
                <img src="${escapeHTML(food.image)}" alt="${escapeHTML(food.name)}">

                <div>
                    <b>${escapeHTML(food.name)}</b>
                    <small>
                        ${formatMoney(food.price)} ·
                        ${escapeHTML(food.category)} ·
                        ${availabilityText}
                    </small>
                </div>

                <div class="admin-actions">
                    <button data-action="edit-food" data-food-id="${food.id}">Edit</button>
                    <button data-action="toggle-food" data-food-id="${food.id}">${toggleText}</button>
                    <button class="danger" data-action="delete-food" data-food-id="${food.id}">Delete</button>
                </div>
            </div>
        `;
    }).join("");
}

/*
 * Opens the food form in edit mode and fills it with the selected food's details.
 */
function editFood(foodId) {
    const selectedFood = foods.find(function (food) {
        return food.id === foodId;
    });

    if (!selectedFood) {
        return;
    }

    const form = getElement("foodForm");

    form.elements.id.value = selectedFood.id;
    form.elements.name.value = selectedFood.name;
    form.elements.category.value = selectedFood.category;
    form.elements.description.value = selectedFood.description;
    form.elements.price.value = selectedFood.price;
    form.elements.image.value = selectedFood.image;
    form.elements.tag.value = selectedFood.tag;

    getElement("foodModalTitle").textContent = "Edit menu item";
    openFoodModal();
}

/*
 * Changes a food item's availability.
 * Paused food remains in the menu but customers cannot add it to their basket.
 */
function toggleFoodAvailability(foodId) {
    const selectedFood = foods.find(function (food) {
        return food.id === foodId;
    });

    if (!selectedFood) {
        return;
    }

    selectedFood.available = !selectedFood.available;

    saveData();
    displayAdminDashboard();
}

/*
 * Deletes a food item after asking the manager to confirm.
 */
function deleteFood(foodId) {
    const selectedFood = foods.find(function (food) {
        return food.id === foodId;
    });

    if (!selectedFood) {
        return;
    }

    const confirmed = confirm("Delete " + selectedFood.name + " from the menu?");

    if (!confirmed) {
        return;
    }

    foods = foods.filter(function (food) {
        return food.id !== foodId;
    });

    saveData();
    displayAdminDashboard();
}

/*
 * Opens the food form for a new menu item.
 * The form is cleared so the manager starts with empty fields.
 */
function prepareNewFoodForm() {
    getElement("foodForm").reset();
    getElement("foodForm").elements.id.value = "";
    getElement("foodModalTitle").textContent = "Add a menu item";

    openFoodModal();
}

/*
 * Shows the food editor window.
 */
function openFoodModal() {
    getElement("foodModal").classList.add("show");
}

/*
 * Hides the food editor window.
 */
function closeFoodModal() {
    getElement("foodModal").classList.remove("show");
}

/*
 * Creates a new food item or updates an existing one using the form values.
 */
function saveFoodForm(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const existingId = formData.get("id");

    const foodDetails = {
        id: existingId ? Number(existingId) : Date.now(),
        name: formData.get("name").trim(),
        category: formData.get("category"),
        description: formData.get("description").trim(),
        price: Number(formData.get("price")),
        image: formData.get("image").trim() ||
            "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=700&q=80",
        tag: formData.get("tag").trim() || "FRESH PICK",
        available: true
    };

    const existingIndex = foods.findIndex(function (food) {
        return food.id === foodDetails.id;
    });

    if (existingIndex >= 0) {
        // Keep the previous availability setting when editing a food item.
        foodDetails.available = foods[existingIndex].available;
        foods[existingIndex] = foodDetails;
    } else {
        // Put a newly created food item at the top of the menu.
        foods.unshift(foodDetails);
    }

    saveData();
    closeFoodModal();
    displayAdminDashboard();
}

// --------------------------------------------------
// 5. ORDER MANAGEMENT
// --------------------------------------------------

/*
 * Displays all orders saved by the customer website in this browser.
 */
function displayOrders() {
    const orderList = getElement("adminOrders");

    if (orders.length === 0) {
        orderList.innerHTML = `
            <div class="admin-empty">
                No orders yet.<br>
                Demo orders from the storefront appear here on this device.
            </div>
        `;
        return;
    }

    orderList.innerHTML = orders.map(function (order) {
        const itemNames = order.items.map(function (item) {
            return (item.quantity || item.qty) + " × " + escapeHTML(item.name);
        }).join(", ");

        const statuses = ["Received", "Preparing", "On the way", "Delivered", "Cancelled"];

        const statusButtons = statuses.map(function (status) {
            return `
                <button
                    data-action="change-status"
                    data-order-id="${escapeHTML(order.id)}"
                    data-status="${status}"
                >${status}</button>
            `;
        }).join("");

        return `
            <article class="order-card">
                <div class="order-top">
                    <b>${escapeHTML(order.id)} · ${escapeHTML(order.customer)}</b>
                    <span>${formatMoney(order.total)}</span>
                </div>

                <p>
                    ${itemNames}<br>
                    Delivery: ${escapeHTML(order.address)}<br>
                    Phone: ${escapeHTML(order.phone)}
                </p>

                <small>${new Date(order.date).toLocaleString()}</small>

                <div class="order-status">
                    ${statusButtons}
                </div>

                <small>Current status: <b>${escapeHTML(order.status)}</b></small>
            </article>
        `;
    }).join("");
}

/*
 * Changes the status of an order, for example from Received to Preparing.
 */
function updateOrderStatus(orderId, newStatus) {
    const selectedOrder = orders.find(function (order) {
        return order.id === orderId;
    });

    if (!selectedOrder) {
        return;
    }

    selectedOrder.status = newStatus;

    saveData();
    displayAdminDashboard();
}

/*
 * Reloads orders from localStorage.
 * This is useful after placing a demo order in another open tab of the same browser.
 */
function refreshDashboardData() {
    foods = loadData("ud_foods", defaultFoods);
    orders = loadData("ud_orders", []);

    displayAdminDashboard();
}

// --------------------------------------------------
// 6. EVENT LISTENERS
// --------------------------------------------------

/*
 * Handles clicks on Edit, Pause, Enable and Delete buttons.
 * One listener handles all food rows, including rows created later.
 */
function setUpFoodListButtons() {
    getElement("adminFoods").addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const foodId = Number(button.dataset.foodId);
        const action = button.dataset.action;

        if (action === "edit-food") {
            editFood(foodId);
        }

        if (action === "toggle-food") {
            toggleFoodAvailability(foodId);
        }

        if (action === "delete-food") {
            deleteFood(foodId);
        }
    });
}

/*
 * Handles clicks on the order status buttons.
 */
function setUpOrderButtons() {
    getElement("adminOrders").addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action='change-status']");

        if (!button) {
            return;
        }

        updateOrderStatus(button.dataset.orderId, button.dataset.status);
    });
}

/*
 * Connects the Add Food, Close, Refresh and Save buttons to their functions.
 */
function setUpAdminFormAndButtons() {
    getElement("newFood").addEventListener("click", prepareNewFoodForm);
    getElement("foodClose").addEventListener("click", closeFoodModal);
    getElement("refreshOrders").addEventListener("click", refreshDashboardData);
    getElement("foodForm").addEventListener("submit", saveFoodForm);
}

/*
 * Refreshes all sections of the management dashboard.
 */
function displayAdminDashboard() {
    displayDashboardSummary();
    displayAdminFoods();
    displayOrders();
}

/*
 * Starts the management portal after the HTML document has loaded.
 */
function initializeAdminPortal() {
    setUpFoodListButtons();
    setUpOrderButtons();
    setUpAdminFormAndButtons();

    displayAdminDashboard();
}

// Start the management portal.
document.addEventListener("DOMContentLoaded", initializeAdminPortal);
