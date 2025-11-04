const form = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const balanceDisplay = document.getElementById("balance");
const ctx = document.getElementById("chart");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const description = document.getElementById("description").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  const category = document.getElementById("category").value;

  if (!description || isNaN(amount)) return alert("Please fill all fields");

  const transaction = {
    id: Date.now(),
    description,
    amount,
    type,
    category
  };

  transactions.push(transaction);
  saveData();
  updateUI();
  form.reset();
});

function updateUI() {
  transactionList.innerHTML = "";

  let totalIncome = 0, totalExpense = 0;

  transactions.forEach((t) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.description}</td>
      <td>₹${t.amount}</td>
      <td style="color:${t.type === "income" ? "green" : "red"}">${t.type}</td>
      <td>${t.category}</td>
      <td><button class="delete-btn" onclick="deleteTransaction(${t.id})">X</button></td>
    `;
    transactionList.appendChild(row);

    if (t.type === "income") totalIncome += t.amount;
    else totalExpense += t.amount;
  });

  const balance = totalIncome - totalExpense;
  incomeDisplay.textContent = `₹${totalIncome.toFixed(2)}`;
  expenseDisplay.textContent = `₹${totalExpense.toFixed(2)}`;
  balanceDisplay.textContent = `₹${balance.toFixed(2)}`;

  updateChart(totalIncome, totalExpense);
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveData();
  updateUI();
}

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

let chart;
function updateChart(income, expense) {
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Income", "Expense"],
      datasets: [{
        data: [income, expense],
        backgroundColor: ["#28a745", "#dc3545"]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });
}

updateUI();



