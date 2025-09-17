const convertButton = document.querySelector(".convert-button")
const fromCurrencySelect = document.querySelector(".currency-from")
const toCurrencySelect = document.querySelector(".currency-select")

function convertValues() {
    const rawValue = document.querySelector(".input-currency").value
    const inputCurrency = parseFloat(rawValue.replace(",", ".").replace(/[^\d.]/g, "")) || 0

    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    const rates = {
        brl: 1,
        dolar: 5.2,
        euro: 5.27,
        libra: 6.20,
        bitcoin: 117000.00,
        iene: 0.039
    }

    const valueInBRL = inputCurrency * rates[fromCurrencySelect.value]
    const convertedValue = valueInBRL / rates[toCurrencySelect.value]

    currencyValueConverted.innerHTML = formatCurrency(convertedValue, toCurrencySelect.value)
    currencyValueToConvert.innerHTML = formatCurrency(inputCurrency, fromCurrencySelect.value)
}
function formatCurrency(value, currency) {
    const formats = {
        brl: ["pt-BR", "BRL"],
        dolar: ["en-US", "USD"],
        euro: ["de-DE", "EUR"],
        libra: ["en-GB", "GBP"],
        iene: ["ja-JP", "JPY"]
    }

    if (currency === "bitcoin") {
        return value.toFixed(6) + " ₿"
    }

    const [locale, currencyCode] = formats[currency]
    return new Intl.NumberFormat(locale, { style: "currency", currency: currencyCode }).format(value)
}
function changeFromCurrency() {
    const currencyImgFrom = document.querySelector(".currency-img-from")
    const currencyNameFrom = document.querySelector(".currency-box p.currency")

    if (fromCurrencySelect.value === "brl") {
        currencyImgFrom.src = "./real.png"
        currencyImgFrom.alt = "Logo Real"
        currencyNameFrom.innerHTML = "Real"
    }
    if (fromCurrencySelect.value === "dolar") {
        currencyImgFrom.src = "./dolar.png"
        currencyImgFrom.alt = "Logo Dólar"
        currencyNameFrom.innerHTML = "Dólar"
    }
    if (fromCurrencySelect.value === "euro") {
        currencyImgFrom.src = "./euro.png"
        currencyImgFrom.alt = "Logo Euro"
        currencyNameFrom.innerHTML = "Euro"
    }
    if (fromCurrencySelect.value === "libra") {
        currencyImgFrom.src = "./libra 1.png"
        currencyImgFrom.alt = "Logo Libra"
        currencyNameFrom.innerHTML = "Libra"
    }
    if (fromCurrencySelect.value === "iene") {
        currencyImgFrom.src = "./iene.jpg"
        currencyImgFrom.alt = "Logo Iene"
        currencyNameFrom.innerHTML = "Iene"
    }
    if (fromCurrencySelect.value === "bitcoin") {
        currencyImgFrom.src = "./bitcoin 1.png"
        currencyImgFrom.alt = "Logo Bitcoin"
        currencyNameFrom.innerHTML = "Bitcoin"
    }
}
function changeToCurrency() {
    const currencyImg = document.querySelector(".currency-img")
    const currencyName = document.getElementById("currency-name")

    if (toCurrencySelect.value === "brl") {
        currencyImg.src = "./real.png"
        currencyImg.alt = "Logo Real"
        currencyName.innerHTML = "Real"
    }
    if (toCurrencySelect.value === "dolar") {
        currencyImg.src = "./dolar.png"
        currencyImg.alt = "Logo Dólar"
        currencyName.innerHTML = "Dólar"
    }
    if (toCurrencySelect.value === "euro") {
        currencyImg.src = "./euro.png"
        currencyImg.alt = "Logo Euro"
        currencyName.innerHTML = "Euro"
    }
    if (toCurrencySelect.value === "libra") {
        currencyImg.src = "./libra 1.png"
        currencyImg.alt = "Logo Libra"
        currencyName.innerHTML = "Libra"
    }
    if (toCurrencySelect.value === "iene") {
        currencyImg.src = "./iene.jpg"
        currencyImg.alt = "Logo Iene"
        currencyName.innerHTML = "Iene"
    }
    if (toCurrencySelect.value === "bitcoin") {
        currencyImg.src = "./bitcoin 1.png"
        currencyImg.alt = "Logo Bitcoin"
        currencyName.innerHTML = "Bitcoin"
    }
}

fromCurrencySelect.addEventListener("change", changeFromCurrency)
toCurrencySelect.addEventListener("change", changeToCurrency)
convertButton.addEventListener("click", convertValues)
