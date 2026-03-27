const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const loadingText = document.getElementById("loading");
const resultText = document.getElementById("result");

// Currency list
const currencies = ["USD", "INR", "EUR", "GBP", "JPY", "AUD", "CAD"];

// Populate dropdowns
currencies.forEach(currency => {
    let option1 = document.createElement("option");
    let option2 = document.createElement("option");

    option1.value = option2.value = currency;
    option1.text = option2.text = currency;

    fromCurrency.add(option1);
    toCurrency.add(option2);
});

// Default values
fromCurrency.value = "USD";
toCurrency.value = "INR";

// Convert function
async function convertCurrency() {
    const amount = document.getElementById("amount").value;

    if (amount === "" || amount <= 0) {
        alert("Please enter valid amount");
        return;
    }

    const from = fromCurrency.value;
    const to = toCurrency.value;

    loadingText.innerText = "Loading...";
    resultText.innerText = "";

    try {
        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${from}`
        );

        if (!response.ok) {
            throw new Error("API error");
        }

        const data = await response.json();
        const rate = data.rates[to];

        if (!rate) {
            throw new Error("Invalid currency");
        }

        const result = (amount * rate).toFixed(2);

        loadingText.innerText = "";
        resultText.innerText = `${amount} ${from} = ${result} ${to}`;

    } catch (error) {
        loadingText.innerText = "";
        resultText.innerText = "Error fetching data. Try again!";
    }
}