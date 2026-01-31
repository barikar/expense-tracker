const { createApp } = Vue;

createApp({
  data() {
    return {
      title: "",
      amount: null,
      type: "Income",
      transactions: JSON.parse(localStorage.getItem("transactions")) || [],
      chart: null
    };
  },
  computed: {
    income() {
      return this.transactions
        .filter(t => t.type === "Income")
        .reduce((sum, t) => sum + t.amount, 0);
    },
    expense() {
      return this.transactions
        .filter(t => t.type === "Expense")
        .reduce((sum, t) => sum + t.amount, 0);
    },
    balance() {
      return this.income - this.expense;
    }
  },
  methods: {
    addTransaction() {
      if (!this.title || !this.amount) return;
      this.transactions.push({
        title: this.title,
        amount: this.amount,
        type: this.type
      });
      this.saveData();
      this.title = "";
      this.amount = null;
      this.updateChart();
    },
    removeTransaction(index) {
      this.transactions.splice(index, 1);
      this.saveData();
      this.updateChart();
    },
    saveData() {
      localStorage.setItem("transactions", JSON.stringify(this.transactions));
    },
    updateChart() {
      const income = this.income;
      const expense = this.expense;

      if (this.chart) this.chart.destroy();

      this.chart = new Chart(document.getElementById("expenseChart"), {
        type: "doughnut",
        data: {
          labels: ["Income", "Expense"],
          datasets: [{
            data: [income, expense],
            backgroundColor: ["#16a34a", "#dc2626"]
          }]
        }
      });
    }
  },
  mounted() {
    this.updateChart();
  }
}).mount("#app");
