function validation(description, amount, type, category, date) {
    if (description.trim() === "") {
        alert("Please enter a description");
        return;
    }
    if (amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }
    if (type.trim() === "") {
        alert("Please select transaction type");
        return;
    }
    if (category.trim() === "") {
        alert("Please select a category");
        return;
    }
    if (date.trim() === "") {
        alert("Please enter a valid date");
        return;
    }
    return true;
}

let editIndex = -1;
let transactions=JSON.parse(localStorage.getItem("transactions"))||[]

function addTransaction(event) {
    event.preventDefault();


    let description = document.getElementById("description").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;
    if (!validation(description, amount, type, category, date)) {
        return;
    }
    let transaction = {
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date,
    }
    if (editIndex === -1) {
        transactions.push(transaction);
    }
    else {
        transactions[editIndex] = transaction;
        editIndex = -1;
    }
    savetransaction();
    displaytransaction();
    document.getElementById("transactionform").reset();

}
function savetransaction()
{
    localStorage.setItem("transactions",JSON.stringify(transactions))
}

function displaytransaction() {
    let record = document.getElementById("record");
    record.innerHTML = "";
    for (let i = 0; i < transactions.length; i++) {
        let row = record.insertRow();
        row.insertCell().textContent = transactions[i].description;
        // row.insertCell().textContent = transactions[i].amount;
        let amount=row.insertCell();
        amount.textContent="₹"+transactions[i].amount;
        if(transactions[i].type==="income"){
            amount.cellname="income-amount";
        }
        else{
            amount.cellname="expense-amount";
        }
        row.insertCell().textContent = transactions[i].type;
        row.insertCell().textContent = transactions[i].category;
        row.insertCell().textContent = transactions[i].date;

        let button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = function () {
            deletetransaction(i);
        }
        button.className = "delete-btn";
        let action = row.insertCell();
        action.appendChild(button);

        let editbutton = document.createElement("button");
        editbutton.textContent = "Edit";
        editbutton.onclick = function () {
            Edittransaction(i);
        }
        editbutton.className = "edit-btn";
        action.appendChild(editbutton);
    }
    updateSummary();
    
    if(transactions.length==0){
        document.getElementById("emptystate").style.display="block";
    }
    else{
        document.getElementById("emptystate").style.display="none";
    }
    

}

function deletetransaction(i) {
    transactions.splice(i, 1);
    
    editIndex = -1;
    document.getElementById("transactionform").reset();
    savetransaction();
    displaytransaction();
    
}


function Edittransaction(i) {
    editIndex = i;

    document.getElementById("description").value = transactions[i].description;
    document.getElementById("amount").value = transactions[i].amount;
    document.getElementById("type").value = transactions[i].type;
    document.getElementById("category").value = transactions[i].category;
    document.getElementById("date").value = transactions[i].date;
}
function updateSummary() {
    let totalExpense = 0;
    let totalIncome = 0;
    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].type === "income") {
            totalIncome += transactions[i].amount;
        }
        else if (transactions[i].type === "expense") {
            totalExpense += transactions[i].amount;
        }
    }
    let balance = totalIncome - totalExpense;
    document.getElementById("tIncome").textContent = "₹" + totalIncome;
    document.getElementById("tExpenses").textContent = "₹" + totalExpense;
    document.getElementById("tbalance").textContent = "₹" + balance;
}
displaytransaction();   