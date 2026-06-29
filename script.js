const WEB_APP_URL="https://script.google.com/macros/s/AKfycbxHD-jmtIWNlYY2Z-ZCSwwUSYQaTMil7F7o-xG1QBkg42vAKLY2clXbJrX_mIPxhEt-/exec";

let inventory = {};

function updateDashboard(){

    const table = document.getElementById("inventoryTable");

    table.innerHTML="";

    let totalStock=0;

    Object.keys(inventory).forEach(function(item){

        const stock=inventory[item];

        totalStock+=stock;

        let status="";
        let badge="";

        if(stock<=5){

            status="Critical";
            badge="critical";

        }

        else if(stock<=15){

            status="Low Stock";
            badge="low";

        }

        else{

            status="Available";
            badge="available";

        }

        table.innerHTML+=`

        <tr>

            <td>${item}</td>

            <td>${stock}</td>

            <td>

                <span class="${badge}">

                ${status}

                </span>

            </td>

        </tr>

        `;

    });

    document.getElementById("productCount").textContent =
    Object.keys(inventory).length;

    document.getElementById("stockCount").textContent =
    totalStock;

    document.getElementById("lastUpdate").textContent =
    new Date().toLocaleTimeString();

}

function saveTransaction(){

    const item=document.getElementById("item").value.trim();

    const quantity=parseInt(document.getElementById("quantity").value);

    const transaction=document.getElementById("transaction").value;

    if(item=="" || isNaN(quantity)){

        alert("Please complete the form.");

        return;

    }

    if(!inventory[item]){

        inventory[item]=0;

    }

    if(transaction=="Add"){

        inventory[item]+=quantity;

    }

    else if(transaction=="Restock"){

        inventory[item]+=quantity;

    }

    else{

        inventory[item]-=quantity;

        if(inventory[item]<0){

            inventory[item]=0;

        }

    }

    updateDashboard();

    fetch(WEB_APP_URL,{

        method:"POST",

        body:JSON.stringify({

            item:item,

            transaction:transaction,

            quantity:quantity,

            stock:inventory[item]

        })

    })

    .then(function(res){

        return res.json();

    })

    .then(function(data){

        console.log(data);

    });

    document.getElementById("item").value="";
    document.getElementById("quantity").value="";
}