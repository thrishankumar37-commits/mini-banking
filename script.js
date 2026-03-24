let balance = 24500.00;
let transactionCount = 3;

const alertBox = document.getElementById('alertBox');
const alertIcon = document.getElementById('alertIcon');
const alertMessage = document.getElementById('alertMessage');
const amountInput = document.getElementById('amountInput');
const balanceDisplay = document.getElementById('currentBalance');
const transactionList = document.getElementById('transactionList');

let alertTimeout;

function showAlert(message, type) {
    clearTimeout(alertTimeout);
    
    const iconClass = type === 'success' ? 'ph-check-circle' : 'ph-warning-circle';
    alertIcon.className = `ph ${iconClass}`;
    alertMessage.textContent = message;
    
    alertBox.className = 'alert';
    void alertBox.offsetWidth;
    alertBox.classList.add(`alert-${type}`, 'show');

    alertTimeout = setTimeout(() => {
        alertBox.classList.remove('show');
    }, 3500);
}

function formatCurrency(amount) {
    return parseFloat(amount).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function getCurrentDateTime() {
    const now = new Date();
    return 'Today, ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function deposit() {
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        showAlert("Please enter a valid amount", "error");
        return;
    }

    const previousBalance = balance;
    balance += amount;
    
    animateValue(balanceDisplay, previousBalance, balance, 800);
    addTransactionLog("Quick Deposit", amount, "deposit", "ph-arrow-down-left");

    amountInput.value = "";
    showAlert(`Successfully deposited $${formatCurrency(amount)}`, "success");
}

function withdraw() {
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        showAlert("Please enter a valid amount", "error");
        return;
    }

    if (amount > balance) {
        showAlert("Insufficient available funds", "error");
        return;
    }

    const previousBalance = balance;
    balance -= amount;
    
    animateValue(balanceDisplay, previousBalance, balance, 800);
    addTransactionLog("Quick Withdrawal", amount, "withdrawal", "ph-arrow-up-right");

    amountInput.value = "";
    showAlert(`Successfully withdrew $${formatCurrency(amount)}`, "success");
}

function checkBalance() {
    showAlert(`Confirmed Available Balance: $${formatCurrency(balance)}`, "success");
}

function addTransactionLog(type, amount, txType, iconClass) {
    transactionCount++;

    const newEntry = document.createElement("li");
    newEntry.className = "transaction-item fade-in-up";

    const formattedAmount = formatCurrency(amount);
    const dateStr = getCurrentDateTime();
    const symbol = txType === "deposit" ? "+" : "-";

    newEntry.innerHTML = `
        <div class="t-icon ${txType}">
            <i class="ph ${iconClass}"></i>
        </div>
        <div class="t-info">
            <div class="t-title">${type}</div>
            <div class="t-date">${dateStr}</div>
        </div>
        <div class="t-amount ${txType}">
            ${symbol}$${formattedAmount}
        </div>
    `;

    transactionList.prepend(newEntry);
    
    if (transactionList.children.length > 8) {
        transactionList.removeChild(transactionList.lastChild);
    }
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentVal = start + (end - start) * easeOutQuart;
        
        obj.innerHTML = formatCurrency(currentVal);
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = formatCurrency(end); 
        }
    };
    window.requestAnimationFrame(step);
}

if (amountInput) {
    amountInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            deposit();
        }
    });
}
