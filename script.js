
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const prices = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");
const planInfo = document.querySelectorAll(".plan-info");

function changeBilling(type) {

    prices.forEach(price => {

        if (type === "monthly") {
            price.textContent = "$" + price.dataset.monthly;
        } else {
            price.textContent = "$" + price.dataset.yearly;
        }

    });

    periods.forEach(period => {
        period.textContent =
            type === "monthly" ? "/ month" : "/ year";
    });

    planInfo.forEach(info => {
        info.textContent =
            type === "monthly" ? "Billed monthly" : "Billed yearly";
    });

    monthlyBtn.classList.toggle("active", type === "monthly");
    yearlyBtn.classList.toggle("active", type === "yearly");

    monthlyBtn.setAttribute(
        "aria-pressed",
        type === "monthly"
    );

    yearlyBtn.setAttribute(
        "aria-pressed",
        type === "yearly"
    );
}

monthlyBtn.addEventListener("click", function() {
    changeBilling("monthly");
});

yearlyBtn.addEventListener("click", function() {
    changeBilling("yearly");
});
