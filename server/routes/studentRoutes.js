
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");
const validateId = require("../middleware/validateId");
const asyncHandler = require("../middleware/asyncHandler");

const {
  getMyProfile,
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const {
  createStudentValidator,
  updateStudentValidator,
} = require("../validators/studentValidators");

// Student: view their own profile
router.get(
  "/profile/me",
  protect,
  authorizeRoles("Student"),
  asyncHandler(getMyProfile)
);

// Admin: view all students
router.get(
  "/",
  protect,
  authorizeRoles("Admin"),
  asyncHandler(getAllStudents)
);

// Admin: view one student
router.get(
  "/:id",
  protect,
  authorizeRoles("Admin"),
  validateId,
  asyncHandler(getStudentById)
);

// Admin: create a student
router.post(
  "/",
  protect,
  authorizeRoles("Admin"),
  createStudentValidator,
  validateRequest,
  asyncHandler(createStudent)
);

// Admin: update a student
router.put(
  "/:id",
  protect,
  authorizeRoles("Admin"),
  validateId,
  updateStudentValidator,
  validateRequest,
  asyncHandler(updateStudent)
);

// Admin: delete a student
router.delete(
  "/:id",
  protect,
  authorizeRoles("Admin"),
  validateId,
  asyncHandler(deleteStudent)
);

module.exports = router;
