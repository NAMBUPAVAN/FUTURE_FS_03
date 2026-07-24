// ================================
// IMPORT MODULES
// ================================

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// ================================
// LOAD ENVIRONMENT VARIABLES
// ================================

dotenv.config();

// ================================
// CREATE EXPRESS APP
// ================================

const app = express();

// ================================
// MIDDLEWARE
// ================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================================
// SERVE STATIC FILES
// ================================

app.use(express.static(path.join(__dirname, "public")));

// ================================
// IMPORT DATABASE CONNECTION
// ================================

const connectDB = require("./config/db");

// Connect MongoDB
connectDB();

// ================================
// IMPORT ROUTES
// ================================

const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");

// ================================
// API ROUTES
// ================================

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);

// ================================
// HOME ROUTE
// ================================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ================================
// 404 HANDLER
// ================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// ================================
// GLOBAL ERROR HANDLER
// ================================

app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });

});

// ================================
// START SERVER
// ================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("=================================");
    console.log("🚀 FreshMart Grocery Store Server");
    console.log("=================================");
    console.log(`Server Running on Port ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});