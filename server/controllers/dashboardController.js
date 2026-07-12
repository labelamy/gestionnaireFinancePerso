const Transaction = require("../models/Transaction");
const Budget = require("../models/Budget");

const getDashboard = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.user._id
    });

    const budgets = await Budget.find({
      user: req.user._id
    });

    let income = 0;
    let expenses = 0;

    transactions.forEach((transaction) => {
      if (transaction.type === "income") {
        income += transaction.amount;
      } else if (transaction.type === "expense") {
        expenses += transaction.amount;
      }
    });

    const budgetTotal = budgets.reduce(
      (total, budget) => total + budget.limit,
      0
    );

    const recentTransactions = transactions
      .sort(
        (a, b) =>
          new Date(b.date) - new Date(a.date)
      )
      .slice(0, 5);


    res.json({
      income,
      expenses,
      balance: income - expenses,
      budgetTotal,
      recentTransactions
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  getDashboard
};