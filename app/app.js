let capital = 0;
let pCapital = document.getElementById("capital");
let sCapital = document.getElementById("capital-num");
let powerSupplyAmount = document.getElementById("ps-amount");
let networkStorageAmount = document.getElementById("ns-amount");
let xeonBoardAmount = document.getElementById("xb-amount");
let surplus = document.getElementById("surplus");
let deficit = document.getElementById("deficit");

const btnSellPowerSupply = document.getElementById("ps-sell-button");
const btnPurchasePowerSupply = document.getElementById("ps-purchase-button");
const btnSellNetworkStorage = document.getElementById("ns-sell-button");
const btnPurchaseNetworkStorage = document.getElementById("ns-purchase-button");
const btnSellXeonBoard = document.getElementById("xb-sell-button");
const btnPurchaseXeonBoard = document.getElementById("xb-purchase-button");
const historyUl = document.getElementById('history-ul');

function refreshCapital() {
    if (capital < 0) {
        pCapital.style.color = "var(--purchase-bgcolor)";
        surplus.hidden = true;
        deficit.hidden = false;
    } else if (capital > 0) {
        pCapital.style.color = "var(--welcome-h2-color)";
        surplus.hidden = false;
        deficit.hidden = true;
    } else {
        pCapital.style.color = "white";
        surplus.hidden = true;
        deficit.hidden = true;
    }
    sCapital.textContent = capital;
}

function createHistorial(historial, type) {
    const newLi = document.createElement('li');
    newLi.classList.add('history-li');
    newLi.textContent = historial;
    if (type === "sell") {
        newLi.style.color = "var(--welcome-h2-color)";
    } else if (type === "purchase") {
        newLi.style.color = "var(--purchase-bgcolor)";
    }
    historyUl.appendChild(newLi);
}

btnSellPowerSupply.addEventListener('click', function () {
    if (powerSupplyAmount.value === "" || powerSupplyAmount.value <= 0) {
        powerSupplyAmount.value = "";
        return;
    }
    let operation = 500 * powerSupplyAmount.value;
    capital += operation;
    refreshCapital();
    createHistorial("Power Supply x" + powerSupplyAmount.value + " : " + operation + "€", "sell");
    powerSupplyAmount.value = "";
});

btnPurchasePowerSupply.addEventListener('click', function () {
    if (powerSupplyAmount.value === "" || powerSupplyAmount.value <= 0) {
        powerSupplyAmount.value = "";
        return;
    }
    let operation = 500 * powerSupplyAmount.value;
    capital -= operation;
    refreshCapital();
    createHistorial("Power Supply x" + powerSupplyAmount.value + " : -" + operation + "€", "purchase");
    powerSupplyAmount.value = "";
});

btnSellNetworkStorage.addEventListener('click', function () {
    if (networkStorageAmount.value === "" || networkStorageAmount.value <= 0) {
        networkStorageAmount.value = "";
        return;
    }
    let operation = 300 * networkStorageAmount.value;
    capital += operation;
    refreshCapital();
    createHistorial("Network Storage x" + networkStorageAmount.value + " : " + operation + "€", "sell");
    networkStorageAmount.value = "";
});

btnPurchaseNetworkStorage.addEventListener('click', function () {
    if (networkStorageAmount.value === "" || networkStorageAmount.value <= 0) {
        networkStorageAmount.value = "";
        return;
    }
    let operation = 300 * networkStorageAmount.value;
    capital -= operation;
    refreshCapital();
    createHistorial("Network Storage x" + networkStorageAmount.value + " : -" + operation + "€", "purchase");
    networkStorageAmount.value = "";
});

btnSellXeonBoard.addEventListener('click', function () {
    if (xeonBoardAmount.value === "" || xeonBoardAmount.value <= 0) {
        xeonBoardAmount.value = "";
        return;
    }
    let operation = 400 * xeonBoardAmount.value;
    capital += operation;
    refreshCapital();
    createHistorial("Xeon Board x" + xeonBoardAmount.value + " : " + operation + "€", "sell");
    xeonBoardAmount.value = "";
});

btnPurchaseXeonBoard.addEventListener('click', function () {
    if (xeonBoardAmount.value === "" || xeonBoardAmount.value <= 0) {
        xeonBoardAmount.value = "";
        return;
    }
    let operation = 400 * xeonBoardAmount.value;
    capital -= operation;
    refreshCapital();
    createHistorial("Xeon Board x" + xeonBoardAmount.value + " : -" + operation + "€", "purchase");
    xeonBoardAmount.value = "";
});