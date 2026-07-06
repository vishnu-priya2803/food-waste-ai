const authMiddleware = (req, res, next) => {
  try {
    // Get user ID from request header
    const userId = req.header("userId");

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Access Denied. User ID is missing.",
      });
    }

    // Save user ID for next middleware/controller
    req.userId = userId;

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Authentication Error",
      error: error.message,
    });
  }
};

module.exports = authMiddleware;