// Select elements from the HTML
const menuButton = document.getElementById("menuButton");
const closeMenu = document.getElementById("closeMenu");
const sideMenu = document.getElementById("sideMenu");

const basketButton = document.getElementById("basketButton");
const basketCount = document.getElementById("basketCount");

const addressForm = document.getElementById("addressForm");
const addressInput = document.getElementById("addressInput");

const addButtons = document.querySelectorAll(".add-button");

// The shopping basket starts empty
let totalBasketItems = 0;

// Open the side menu
menuButton.addEventListener("click", function () {
    sideMenu.classList.add("open");
});

// Close the side menu
closeMenu.addEventListener("click", function () {
    sideMenu.classList.remove("open");
});

// Close the side menu after clicking one of its links
const sideMenuLinks = sideMenu.querySelectorAll("a");

sideMenuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        sideMenu.classList.remove("open");
    });
});

// Add a product to the basket
addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        totalBasketItems = totalBasketItems + 1;

        basketCount.textContent = totalBasketItems;

        const productCard = button.closest(".product-card");
        const productName = productCard.dataset.product;

        button.textContent = "✓";

        setTimeout(function () {
            button.textContent = "+";
        }, 700);

        console.log(productName + " was added to the basket.");
    });
});

// Check the customer's address
addressForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerAddress = addressInput.value.trim();

    if (customerAddress === "") {
        alert("Please enter your delivery address.");
        addressInput.focus();
        return;
    }

    alert(
        "Thank you! We will check delivery availability for:\n\n" +
        customerAddress
    );
});

// Show the basket total
basketButton.addEventListener("click", function () {
    if (totalBasketItems === 0) {
        alert("Your basket is currently empty.");
    } else {
        alert(
            "You currently have " +
            totalBasketItems +
            " item(s) in your basket."
        );
    }
});