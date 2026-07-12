const Transaction = require("../models/Transaction");


// Créer une transaction
const createTransaction = async (req, res) => {
  try {
    const {
      type,
      amount,
      category,
      description,
      date
    } = req.body;

    const transaction = await Transaction.create({
      user: req.user._id,
      type,
      amount,
      category,
      description,
      date
    });

    res.status(201).json(transaction);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Récupérer les transactions de l'utilisateur
const getTransactions = async (req, res) => {
  try {

    const transactions = await Transaction.find({
      user: req.user._id
    }).sort({
      date: -1
    });

    res.json(transactions);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Modifier une transaction
const updateTransaction = async (req, res) => {
  try {

    const transaction = await Transaction.findOne({
      _id: req.params.id,
      user: req.user._id
    });


    if (!transaction) {
      return res.status(404).json({
        message: "Transaction non trouvée"
      });
    }


    const updatedTransaction =
      await Transaction.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true
        }
      );


    res.json(updatedTransaction);


  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Supprimer une transaction
const deleteTransaction = async (req, res) => {
  try {

    const transaction =
      await Transaction.findOne({
        _id: req.params.id,
        user: req.user._id
      });


    if (!transaction) {
      return res.status(404).json({
        message: "Transaction non trouvée"
      });
    }


    await transaction.deleteOne();


    res.json({
      message: "Transaction supprimée"
    });


  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction
};