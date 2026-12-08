
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please log in first.",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource.",
      });
    }

    next();
  };
};

// Allow access to the Original Admin only.
const authorizeSuperAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Please log in first.",
    });
  }

  if (
    req.user.role !== "Admin" ||
    req.user.isSuperAdmin !== true
  ) {
    return res.status(403).json({
      success: false,
      message: "Only the Original Admin can manage Admin accounts.",
    });
  }

  next();
};

module.exports = authorizeRoles;
module.exports.authorizeSuperAdmin = authorizeSuperAdmin;
