function parseSalary(value) {
    if (!value) return 0;
    return parseFloat(value.replace(/[^0-9.]/g, "")) || 0;
}

function formatCurrency(num) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(num);
}

const salaryInput = document.getElementById("salary");
const tipInput = document.getElementById("tip");
const toggleBtn = document.getElementById("toggle");
const totalEl = document.getElementById("total");
const calcBtn = document.getElementById("calcBtn");

let visible = false;

toggleBtn.addEventListener("click", () => {
    visible = !visible;
    salaryInput.type = visible ? "text" : "password";
    toggleBtn.textContent = visible ? "🙈" : "👁️";
});

function calculate() {
    const salary = parseSalary(salaryInput.value);
    const tip = parseFloat(tipInput.value) || 0;

    const total = salary + (salary * (tip / 100));

    totalEl.textContent = formatCurrency(total);
}

calcBtn.addEventListener("click", calculate);
