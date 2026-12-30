// Load environment variables
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

// Import database connection
const pool = require("./config/database");

const app = express();

const PORT = process.env.PORT || 5000;

// ======================================
// MIDDLEWARE
// ======================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================================
// AUTHENTICATION ROUTES
// ======================================

app.use("/api/auth", authRoutes);
// ======================================
// HOME ROUTE
// ======================================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to BizLink Malawi API"
    });
});

// ======================================
// HEALTH CHECK ROUTE
// ======================================

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "BizLink Malawi backend is running successfully"
    });
});

// ======================================
// DATABASE CONNECTION TEST
// ======================================

app.get("/api/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            success: true,
            message: "BizLink database connected successfully",
            databaseTime: result.rows[0].now
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// ======================================
// START SERVER
// ======================================

app.listen(PORT, () => {
    console.log(`BizLink Malawi API running on http://localhost:${PORT}`);
});