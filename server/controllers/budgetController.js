const Budget = require("../models/Budget");

// Créer un budget
const createBudget = async (req, res) => {
  try {
    const { category, limit, month, year } = req.body;

    // Vérifier si un budget existe déjà
    const existingBudget = await Budget.findOne({
      user: req.user._id,
      category,
      month,
      year
    });

    if (existingBudget) {
      return res.status(400).json({
        message:
          "Un budget existe déjà pour cette catégorie et cette période."
      });
    }

    const budget = await Budget.create({
      user: req.user._id,
      category,
      limit,
      month,
      year
    });

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Obtenir les budgets de l'utilisateur connecté
const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({
      user: req.user._id
    });

    res.json(budgets);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Modifier un budget
const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!budget) {
      return res.status(404).json({
        message: "Budget non trouvé"
      });
    }

    const updatedBudget = await Budget.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedBudget);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Supprimer un budget
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!budget) {
      return res.status(404).json({
        message: "Budget non trouvé"
      });
    }

    await budget.deleteOne();

    res.json({
      message: "Budget supprimé"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createBudget,
  getBudgets,
  updateBudget,
  deleteBudget
};