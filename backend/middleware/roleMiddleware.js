// ==========================================
// Role Authorization Middleware
// ==========================================

const roleMiddleware = (...allowedRoles) => {

  return (req, res, next) => {

    try {

      // Check if user exists
      if (!req.user) {

        return res.status(401).json({

          success: false,

          message: "Please login first."

        });

      }

      // Check User Role
      if (!allowedRoles.includes(req.user.role)) {

        return res.status(403).json({

          success: false,

          message: "Access Denied. You don't have permission."

        });

      }

      // Continue
      next();

    }

    catch (error) {

      res.status(500).json({

        success: false,

        message: error.message

      });

    }

  };

};

module.exports = roleMiddleware;