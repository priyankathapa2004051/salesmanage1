import { ROLES, ERROR_MESSAGES } from "../utils/constant.js";

/**
 * Role-based access control middleware
 * @param  {...string} allowedRoles 
 */
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: ERROR_MESSAGES.UNAUTHORIZED,
      });
    }
    next();
  };
};

export default authorizeRoles;
// Usage in routes:
// router.get("/manager/dashboard", auth, authorizeRoles(ROLES.MANAGER), dashboardController.managerDashboard);
