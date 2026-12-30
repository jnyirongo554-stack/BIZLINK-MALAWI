const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getUserProfile,
    updateProfile,
    changePassword,
    deactivateAccount
} = require("../controllers/authController");

const authenticateUser = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


// ==========================================
// USER REGISTRATION
// POST /api/auth/register
// ==========================================

router.post("/register", registerUser);


// ==========================================
// USER LOGIN
// POST /api/auth/login
// ==========================================

router.post("/login", loginUser);


// ==========================================
// PROTECTED USER PROFILE
// GET /api/auth/me
// ==========================================

router.get("/me", authenticateUser, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "You are authenticated successfully.",
        user: {
            userId: req.user.userId,
            role: req.user.role
        }
    });
});


// ==========================================
// GET COMPLETE USER PROFILE
// GET /api/auth/profile
// ==========================================

router.get(
    "/profile",
    authenticateUser,
    getUserProfile
);


// ==========================================
// UPDATE USER PROFILE
// PUT /api/auth/profile
// ==========================================

router.put(
    "/profile",
    authenticateUser,
    updateProfile
);


// ==========================================
// CHANGE USER PASSWORD
// PUT /api/auth/change-password
// ==========================================

router.put(
    "/change-password",
    authenticateUser,
    changePassword
);


// ==========================================
// DEACTIVATE USER ACCOUNT
// PUT /api/auth/deactivate
// ==========================================

router.put(
    "/deactivate",
    authenticateUser,
    deactivateAccount
);


// ==========================================
// CUSTOMER-ONLY DASHBOARD
// GET /api/auth/customer-dashboard
// ==========================================

router.get(
    "/customer-dashboard",
    authenticateUser,
    authorizeRoles("customer"),
    (req, res) => {
        return res.status(200).json({
            success: true,
            message: "Welcome to the customer dashboard."
        });
    }
);


// ==========================================
// BUSINESS-ONLY DASHBOARD
// GET /api/auth/business-dashboard
// ==========================================

router.get(
    "/business-dashboard",
    authenticateUser,
    authorizeRoles("business"),
    (req, res) => {
        return res.status(200).json({
            success: true,
            message: "Welcome to the business dashboard."
        });
    }
);


// ==========================================
// SUPPLIER-ONLY DASHBOARD
// GET /api/auth/supplier-dashboard
// ==========================================

router.get(
    "/supplier-dashboard",
    authenticateUser,
    authorizeRoles("supplier"),
    (req, res) => {
        return res.status(200).json({
            success: true,
            message: "Welcome to the supplier dashboard."
        });
    }
);


// ==========================================
// ADMIN-ONLY DASHBOARD
// GET /api/auth/admin-dashboard
// ==========================================

router.get(
    "/admin-dashboard",
    authenticateUser,
    authorizeRoles("admin"),
    (req, res) => {
        return res.status(200).json({
            success: true,
            message: "Welcome to the admin dashboard."
        });
    }
);


// ==========================================
// TEMPORARY AUTHENTICATION ROUTE TEST
// GET /api/auth/test-route
// ==========================================

router.get("/test-route", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Authentication routes are loading correctly."
    });
});


// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;