const pool = require("../config/database");

// ==========================================
// FIND USER BY EMAIL
// ==========================================

const findUserByEmail = async (email) => {
    const query = `
        SELECT *
        FROM users
        WHERE LOWER(email) = LOWER($1)
        LIMIT 1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};


// ==========================================
// FIND USER BY ID
// ==========================================

const findUserById = async (userId) => {
    const query = `
        SELECT
            user_id,
            full_name,
            email,
            phone_number,
            role,
            account_status,
            email_verified,
            phone_verified,
            profile_image,
            created_at
        FROM users
        WHERE user_id = $1
        LIMIT 1
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0];
};


// ==========================================
// CREATE NEW USER
// ==========================================

const createUser = async (
    fullName,
    email,
    phoneNumber,
    passwordHash,
    role
) => {
    const query = `
        INSERT INTO users (
            full_name,
            email,
            phone_number,
            password_hash,
            role
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING
            user_id,
            full_name,
            email,
            phone_number,
            role,
            account_status,
            created_at
    `;

    const values = [
        fullName,
        email,
        phoneNumber,
        passwordHash,
        role
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};


// ==========================================
// UPDATE USER PROFILE
// ==========================================

const updateUserProfile = async (
    userId,
    fullName,
    phoneNumber
) => {
    const query = `
        UPDATE users
        SET
            full_name = $1,
            phone_number = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $3
        RETURNING
            user_id,
            full_name,
            email,
            phone_number,
            role,
            account_status,
            profile_image,
            updated_at
    `;

    const values = [
        fullName,
        phoneNumber,
        userId
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};


// ==========================================
// UPDATE USER PASSWORD
// ==========================================

const updateUserPassword = async (userId, passwordHash) => {
    const query = `
        UPDATE users
        SET
            password_hash = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $2
        RETURNING user_id
    `;

    const result = await pool.query(query, [
        passwordHash,
        userId
    ]);

    return result.rows[0];
};


// ==========================================
// DEACTIVATE USER ACCOUNT
// ==========================================

const deactivateUser = async (userId) => {

    const query = `
        UPDATE users
        SET
            account_status = 'deactivated',
            updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $1
        RETURNING
            user_id,
            full_name,
            email,
            account_status
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0];
};


// ==========================================
// EXPORT FUNCTIONS
// ==========================================

module.exports = {
    findUserByEmail,
    findUserById,
    createUser,
    updateUserProfile,
    updateUserPassword,
    deactivateUser
};