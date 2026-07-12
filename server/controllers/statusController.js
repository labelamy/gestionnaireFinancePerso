const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");
const Budget = require("../models/Budget");

const getBudgetStatus = async (req, res) => {
    try {
      const { month, year } = req.query;
  
      const startDate = new Date(Number(year), Number(month) - 1, 1);
      const endDate = new Date(Number(year), Number(month), 1);
  
      const budgets = await Budget.find({
        user: req.user._id,
        month: Number(month),
        year: Number(year)
      });
  
      const result = await Promise.all(
        budgets.map(async (budget) => {
          const expenses = await Transaction.aggregate([
            {
              $match: {
                user: new mongoose.Types.ObjectId(req.user._id),
                type: "expense",
                category: budget.category,
                date: {
                  $gte: startDate,
                  $lt: endDate
                }
              }
            },
            {
              $group: {
                _id: null,
                total: { $sum: "$amount" }
              }
            }
          ]);
  
          const spent = expenses[0]?.total || 0;
  
          return {
            category: budget.category,
            limit: budget.limit,
            spent,
            remaining: budget.limit - spent,
            percentUsed:budget.limit > 0
            ? Math.round((spent / budget.limit) * 100)
            : 0
          };
        })
      );
  
      res.json(result);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

module.exports = getBudgetStatus;