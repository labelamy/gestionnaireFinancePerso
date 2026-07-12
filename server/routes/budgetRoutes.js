const express = require("express");
const router = express.Router();

const {
    createBudget,
    getBudgets,
    updateBudget,
    deleteBudget
} = require("../controllers/budgetController");

const getBudgetStatus = require("../controllers/statusController");

const {
    protect,
} = require("../middleware/authMiddleware");

router.route("/")
  .post(protect, createBudget)
  .get(protect, getBudgets);

router.get("/status", protect, getBudgetStatus);  

router.route("/:id")
  .put(protect, updateBudget)
  .delete(protect, deleteBudget);

module.exports = router;