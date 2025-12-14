
const buttons1 = document.querySelectorAll(".button1");
const buttons2 = document.querySelectorAll(".button2");
const inputFrom = document.querySelector(".input01");
const inputTo = document.querySelector(".input02");
const result01 = document.getElementById("result01");
const result02 = document.getElementById("result02");

let fromCurrency = "RUB";
let toCurrency = "USD";
let inputSon = "from";
let internet = false;

function normalizeInput(input) {
    let value = input.value;
    value = value.replace(/,/g, ".");
    value = value.replace(/[^0-9.]/g, "");
    const parts = value.split(".");
    if (parts.length > 2) {
        value = parts[0] + "." + parts.slice(1).join("");
    }
    if (parts[1] && parts[1].length > 5) {
        value = parts[0] + "." + parts[1].slice(0, 5);
    }
    input.value = value;
    return Number(value);
}
buttons1.forEach(button => {
    button.addEventListener("click", () => {
        buttons1.forEach(b => b.classList.remove("blue"));
        button.classList.add("blue");
        fromCurrency = button.value;
        makeNew();
    });
});

buttons2.forEach(button => {
    button.addEventListener("click", () => {
        buttons2.forEach(b => b.classList.remove("blue"));
        button.classList.add("blue");
        toCurrency = button.value;
        makeNew();
    });
});
inputFrom.addEventListener("input", () => {
    inputSon = "from";
    normalizeInput(inputFrom);
    makeNew();
});

inputTo.addEventListener("input", () => {
    inputSon = "to";
    normalizeInput(inputTo);
    makeNew();
});
function makeNew() {

if (!navigator.onLine) {
    internet = true;
    return; 
}
    let amount = inputSon === "from"
        ? normalizeInput(inputFrom)
        : normalizeInput(inputTo);

    if (isNaN(amount)) return;
    if (fromCurrency === toCurrency) {
        inputFrom.value = amount;
        inputTo.value = amount;
        result01.innerHTML = `1 ${fromCurrency} = 1 ${toCurrency}`;
        result02.innerHTML = `1 ${toCurrency} = 1 ${fromCurrency}`;
        return;
    }
    const API_URL = `https://v6.exchangerate-api.com/v6/3bbda6468c58871d86291c58/latest/${fromCurrency}`;
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            if (!data.conversion_rates) {
                throw new Error("Rates yoxdur");
            }
            const rateFromTo = data.conversion_rates[toCurrency];
            const rateToFrom = 1 / rateFromTo;
            if (inputSon === "from") {
                inputTo.value = (amount * rateFromTo).toFixed(5);
            } else {
                inputFrom.value = (amount * rateToFrom).toFixed(5);
            }
            result01.innerHTML = `1 ${fromCurrency} = ${rateFromTo.toFixed(5)} ${toCurrency}`;
            result02.innerHTML = `1 ${toCurrency} = ${rateToFrom.toFixed(5)} ${fromCurrency}`;
        })
}

window.addEventListener("online", () => {
    if (internet) {
        makeNew();          
        internet = false;
    }
});

window.addEventListener("offline", () => {
    internet = true;
});

makeNew();


