const jwt = require("jsonwebtoken");

// ==========================================
// Generate JWT Token
// ==========================================

const generateToken = (user) => {

    return jwt.sign(
        {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRE,
        }
    );

};

// ==========================================
// Verify JWT Token
// ==========================================

const verifyToken = (token) => {

    return jwt.verify(
        token,
        process.env.JWT_SECRET
    );

};

module.exports = {
    generateToken,
    verifyToken,
};