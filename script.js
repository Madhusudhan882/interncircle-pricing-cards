
// Get the billing buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Get all price and billing label elements
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    // Update all prices
    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    // Update billing labels
    units.forEach(function(unit) {
        unit.textContent = period === "monthly"
            ? "per month"
            : "per year";
    });

    // Update button accessibility state
    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );

    // Update active button design
    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );
}

// Monthly button event
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button event
yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Show monthly prices when page opens
setPeriod("monthly");
