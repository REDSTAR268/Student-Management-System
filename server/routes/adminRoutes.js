
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  authorizeSuperAdmin,
} = require("../middleware/roleMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const asyncHandler = require("../middleware/asyncHandler");

const {
  getDashboardStats,
  getAllAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} = require("../controllers/adminController");

// Admin Dashboard
router.get(
  "/dashboard",
  protect,
  authorizeRoles("Admin"),
  asyncHandler(getDashboardStats)
);

// Admin Management - Original Admin only

// Get all Admin accounts
router.get(
  "/accounts",
  protect,
  authorizeSuperAdmin,
  asyncHandler(getAllAdmins)
);

// Create a new Admin account
router.post(
  "/accounts",
  protect,
  authorizeSuperAdmin,
  asyncHandler(createAdmin)
);

// Update an Admin account
router.put(
  "/accounts/:id",
  protect,
  authorizeSuperAdmin,
  asyncHandler(updateAdmin)
);

// Delete an Admin account
router.delete(
  "/accounts/:id",
  protect,
  authorizeSuperAdmin,
  asyncHandler(deleteAdmin)
);

module.exports = router;
