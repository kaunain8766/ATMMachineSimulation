// HashMap equivalent (PIN -> Account)
let accountMap = {
    "1234": {
        balance: 5000,
        transactions: [] // ArrayList equivalent
    }
};

let currentAccount = null;

function login() {
    let pin = document.getElementById("pin").value;
    let msg = document.getElementById("message");

    if (accountMap[pin]) {
        currentAccount = accountMap[pin];
        document.getElementById("login").style.display = "none";
        document.getElementById("atm").style.display = "block";
        updateBalance();
        msg.innerText = "Login successful ✅";
    } else {
        msg.innerText = "Invalid PIN ❌";
    }
}

function withdraw() {
    let amount = Number(document.getElementById("amount").value);
    let msg = document.getElementById("message");

    if (amount <= 0) {
        msg.innerText = "Enter valid amount ❌";
        return;
    }

    if (amount > currentAccount.balance) {
        msg.innerText = "Insufficient balance ❌";
        return;
    }

    currentAccount.balance -= amount;
    currentAccount.transactions.push("Withdrawn ₹" + amount);
    updateBalance();
    msg.innerText = "Withdrawal successful 💸";
}

function checkBalance() {
    document.getElementById("message").innerText =
        "Current Balance: ₹" + currentAccount.balance;
}

function miniStatement() {
    let list = document.getElementById("statement");
    list.innerHTML = "";

    currentAccount.transactions.slice(-5).forEach(t => {
        let li = document.createElement("li");
        li.innerText = t;
        list.appendChild(li);
    });
}

function logout() {
    currentAccount = null;
    document.getElementById("atm").style.display = "none";
    document.getElementById("login").style.display = "block";
    document.getElementById("pin").value = "";
    document.getElementById("statement").innerHTML = "";
    document.getElementById("message").innerText = "Logged out 🔒";
}

function updateBalance() {
    document.getElementById("balance").innerText = currentAccount.balance;
}
