
const express = require("express");
const router = express.Router();

const {
  registerStudent,
  loginUser,
  getMe,
  updateMyProfile,
  changeMyPassword,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const asyncHandler = require("../middleware/asyncHandler");

const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidators");

// Public: register a Student
router.post(
  "/register",
  registerValidator,
  validateRequest,
  asyncHandler(registerStudent)
);

// Public: login
router.post(
  "/login",
  loginValidator,
  validateRequest,
  asyncHandler(loginUser)
);

// Protected: get current user
router.get(
  "/me",
  protect,
  asyncHandler(getMe)
);

// Protected: update own account details
router.put(
  "/me",
  protect,
  asyncHandler(updateMyProfile)
);

// Protected: change own password
router.put(
  "/change-password",
  protect,
  asyncHandler(changeMyPassword)
);

module.exports = router;
