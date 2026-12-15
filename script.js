let editIndex=-1;
let transactions = [];
function addTransaction(event) {
    event.preventDefault();

    let description = document.getElementById("description").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;
    let transaction = {
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date,
    }
    if(editIndex===-1)
    {
        transactions.push(transaction);
    }
    else{
        transactions[editIndex]=transaction;
        editIndex=-1;
    }
    
    displaytransaction();
    document.getElementById("transactionform").reset;

}

function displaytransaction() {
    let record = document.getElementById("record");
    record.innerHTML = "";
    for (let i = 0; i < transactions.length; i++) {
        let row = record.insertRow();
        row.insertCell().textContent = transactions[i].description;
        row.insertCell().textContent = transactions[i].amount;
        row.insertCell().textContent = transactions[i].type;
        row.insertCell().textContent = transactions[i].category;
        row.insertCell().textContent = transactions[i].date;

        let button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = function () {
            deletetransaction(i);
        }
        let action = row.insertCell();
        action.appendChild(button);

        let editbutton = document.createElement("button");
        editbutton.textContent = "Edit";
        editbutton.onclick = function () {
            Edittransaction(i);
        }
        action.appendChild(editbutton);
    }
    document.getElementById("transactionform").reset;

}

function deletetransaction(i) {
    transactions.splice(i,1);
    displaytransaction();
}

function Edittransaction(i){
    editIndex=i;
    document.getElementById("description").value=transcation[i].description;
    document.getElementById("amount").value=transcation[i].amount;
    document.getElementById("type").value=transcation[i].type;
    document.getElementById("category").value=transcation[i].category;
    document.getElementById("date").value=transcation[i].date;
    
}