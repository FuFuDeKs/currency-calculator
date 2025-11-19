console.log("JS loaded");

const amountInput = document.getElementById("amount");
const currencyToSelect = document.getElementById("currency-to");
const button = document.getElementById("convert");
const outputContainer = document.getElementById("output");

button.addEventListener(`click`, convertCurrency);

function convertCurrency() {
    // console.log(amountInput, currencyToSelect, button, outputContainer);
    let activeCurrencyRate;


    if (currencyToSelect.value == "USD") {
        activeCurrencyRate = 1.1326;
    }
    if(currencyToSelect.value == "GBP"){
        activeCurrencyRate = 0.8626;
    }

    outputContainer.innerHTML = amountInput.value * activeCurrencyRate;
};