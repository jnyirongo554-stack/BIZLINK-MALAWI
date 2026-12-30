const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/database");

const {
    findUserByEmail,
    findUserById,
    createUser,
    updateUserProfile,
    updateUserPassword,
    deactivateUser
} = require("../models/userModel");


// ==========================================
// USER REGISTRATION
// ==========================================

const registerUser = async (req, res) => {
    try {

        const { fullName, email, phoneNumber, password, role } = req.body;

        if (
            typeof fullName !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            typeof role !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        if (fullName.trim().length < 2) {
            return res.status(400).json({
                success: false,
                message: "Full name must contain at least 2 characters."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters and cannot exceed 72 bytes."
            });
        }

        const allowedRoles = ["customer", "business", "supplier"];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid account role."
            });
        }

        const existingUser = await findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const newUser = await createUser(
            fullName.trim(),
            normalizedEmail,
            typeof phoneNumber === "string" && phoneNumber.trim()
                ? phoneNumber.trim()
                : null,
            passwordHash,
            role
        );

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured.");
        }

        const token = jwt.sign(
            {
                userId: newUser.user_id,
                role: newUser.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(201).json({
            success: true,
            message: "Account created successfully.",
            token,
            user: newUser
        });

    } catch (error) {

        console.error("Registration error:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        return res.status(500).json({
            success: false,
            message: "An error occurred during registration."
        });
    }
};


// ==========================================
// USER LOGIN
// ==========================================

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const user = await findUserByEmail(email.trim().toLowerCase());

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        if (user.account_status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Your account is not currently active."
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured.");
        }

        const token = jwt.sign(
            {
                userId: user.user_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        await pool.query(
            "UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE user_id = $1",
            [user.user_id]
        );

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                phone_number: user.phone_number,
                role: user.role,
                account_status: user.account_status
            }
        });

    } catch (error) {

        console.error("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "An error occurred during login."
        });
    }
};


// ==========================================
// GET USER PROFILE
// ==========================================

const getUserProfile = async (req, res) => {
    try {

        const user = await findUserById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        console.error("Get profile error:", error.message);

        return res.status(500).json({
            success: false,
            message: "An error occurred while retrieving your profile."
        });
    }
};


// ==========================================
// UPDATE USER PROFILE
// ==========================================

const updateProfile = async (req, res) => {
    try {

        const { fullName, phoneNumber } = req.body;

        if (
            typeof fullName !== "string" ||
            fullName.trim().length < 2
        ) {
            return res.status(400).json({
                success: false,
                message: "Full name must contain at least 2 characters."
            });
        }

        if (
            phoneNumber !== null &&
            phoneNumber !== undefined &&
            typeof phoneNumber !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid phone number."
            });
        }

        const updatedUser = await updateUserProfile(
            req.user.userId,
            fullName.trim(),
            phoneNumber?.trim() || null
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: updatedUser
        });

    } catch (error) {

        console.error("Profile update error:", error.message);

        return res.status(500).json({
            success: false,
            message: "An error occurred while updating your profile."
        });
    }
};


// ==========================================
// CHANGE USER PASSWORD
// ==========================================

const changePassword = async (req, res) => {
    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = req.body;

        if (
            typeof currentPassword !== "string" ||
            typeof newPassword !== "string" ||
            typeof confirmPassword !== "string" ||
            !currentPassword ||
            !newPassword ||
            !confirmPassword
        ) {
            return res.status(400).json({
                success: false,
                message: "All password fields are required."
            });
        }

        if (
            newPassword.length < 8 ||
            Buffer.byteLength(newPassword, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "New password must contain at least 8 characters and cannot exceed 72 bytes."
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "New passwords do not match."
            });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from your current password."
            });
        }

        const result = await pool.query(
            "SELECT password_hash FROM users WHERE user_id = $1",
            [req.user.userId]
        );

        const user = result.rows[0];

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const passwordMatch = await bcrypt.compare(
            currentPassword,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect."
            });
        }

        const newPasswordHash = await bcrypt.hash(newPassword, 12);

        const updatedUser = await updateUserPassword(
            req.user.userId,
            newPasswordHash
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Password changed successfully. Please log in again."
        });

    } catch (error) {

        console.error("Change password error:", error.message);

        return res.status(500).json({
            success: false,
            message: "An error occurred while changing your password."
        });
    }
};


// ==========================================
// DEACTIVATE USER ACCOUNT
// ==========================================

const deactivateAccount = async (req, res) => {
    try {

        const { currentPassword } = req.body;

        if (
            typeof currentPassword !== "string" ||
            !currentPassword
        ) {
            return res.status(400).json({
                success: false,
                message: "Current password is required."
            });
        }

        const result = await pool.query(
            `SELECT password_hash, account_status
             FROM users
             WHERE user_id = $1`,
            [req.user.userId]
        );

        const user = result.rows[0];

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        if (user.account_status !== "active") {
            return res.status(400).json({
                success: false,
                message: "Your account is not active."
            });
        }

        const passwordMatch = await bcrypt.compare(
            currentPassword,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect."
            });
        }

        const updatedUser = await deactivateUser(
            req.user.userId
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Your account has been deactivated successfully.",
            user: updatedUser
        });

    } catch (error) {

        console.error("Account deactivation error:", error.message);

        return res.status(500).json({
            success: false,
            message: "An error occurred while deactivating your account."
        });
    }
};


// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateProfile,
    changePassword,
    deactivateAccount
};