let transactions = JSON.parse(localStorage.getItem("data")) || [];

function addTransaction() {
  let desc = document.getElementById("desc").value;
  let amount = document.getElementById("amount").value;

  if (desc === "" || amount === "") return;

  let transaction = {
    desc: desc,
    amount: Number(amount)
  };

  transactions.push(transaction);

  localStorage.setItem("data", JSON.stringify(transactions));

  displayData();
}

function displayData() {
  let list = document.getElementById("list");
  let balance = 0;

  list.innerHTML = "";

  transactions.forEach((t) => {
    let li = document.createElement("li");
    li.innerText = `${t.desc} : ₹${t.amount}`;
    list.appendChild(li);

    balance += t.amount;
  });

  document.getElementById("balance").innerText = balance;
}

function displayData() {
  let list = document.getElementById("list");
  let balance = 0;

  list.innerHTML = "";

  transactions.forEach((t, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${t.desc} : ₹${t.amount}
      <button onclick="deleteTransaction(${index})">X</button>
    `;

    list.appendChild(li);

    balance += t.amount;
  });

  document.getElementById("balance").innerText = balance;
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("data", JSON.stringify(transactions));
  displayData();
}
li.innerHTML = `
  ${t.desc} : ₹${t.amount > 0 ? "+" : ""}${t.amount}
  <button onclick="deleteTransaction(${index})">X</button>
`;
function displayData() {
  let list = document.getElementById("list");
  let balance = 0;

  list.innerHTML = "";

  transactions.forEach((t, index) => {
    let li = document.createElement("li");

    let typeClass = t.amount >= 0 ? "income" : "expense";

    li.innerHTML = `
      <span>${t.desc}</span>
      <span class="${typeClass}">
        ₹${t.amount > 0 ? "+" : ""}${t.amount}
      </span>
      <button class="delete-btn" onclick="deleteTransaction(${index})">X</button>
    `;

    list.appendChild(li);

    balance += t.amount;
  });

  document.getElementById("balance").innerText = balance;
}
