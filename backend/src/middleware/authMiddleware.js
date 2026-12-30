const jwt = require("jsonwebtoken");
const pool = require("../config/database");

// ==========================================
// JWT AUTHENTICATION MIDDLEWARE
// ==========================================

const authenticateUser = async (req, res, next) => {

    try {

        // GET AUTHORIZATION HEADER
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. Authentication token required."
            });
        }

        // EXTRACT TOKEN
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token."
            });
        }

        // VERIFY JWT TOKEN
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // CHECK USER IN DATABASE
        const result = await pool.query(
            `SELECT user_id, role, account_status
             FROM users
             WHERE user_id = $1`,
            [decoded.userId]
        );

        // CHECK IF USER EXISTS
        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "User account not found."
            });
        }

        const user = result.rows[0];

        // CHECK ACCOUNT STATUS
        if (user.account_status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Your account is not active. Access denied."
            });
        }

        // ATTACH CURRENT USER INFORMATION
        req.user = {
            userId: user.user_id,
            role: user.role
        };

        // CONTINUE TO NEXT MIDDLEWARE
        next();

    } catch (error) {

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Authentication token has expired. Please log in again."
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token."
            });
        }

        console.error("Authentication middleware error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Authentication error. Please try again."
        });
    }
};

module.exports = authenticateUser;