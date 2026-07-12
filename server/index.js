const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/transactions", require("./routes/transactionRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/budgets", require("./routes/budgetRoutes"))

app.get("/", (req, res) => {
  res.json({ message: "Gestionnaire de finances personnelles" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>  {
    console.log(`Le serveur en cours d'exécution sur le port ${PORT}`);
});

const connectDB = require("./config/db");
connectDB();