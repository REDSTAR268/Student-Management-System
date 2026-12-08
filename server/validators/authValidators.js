
const { body } = require("express-validator");

const registerValidator = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is required.")
    .isLength({ min: 2, max: 100 })
    .withMessage("Full name must be between 2 and 100 characters."),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required.")
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail(),

  body("password")
    .isString()
    .withMessage("Password must be text.")
    .isLength({ min: 8 })
    .withMessage("Password must contain at least 8 characters."),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required.")
    .isLength({ min: 7, max: 20 })
    .withMessage("Please enter a valid phone number."),

  body("course")
    .trim()
    .notEmpty()
    .withMessage("Course is required.")
    .isLength({ max: 100 })
    .withMessage("Course name is too long."),

  body("level")
    .trim()
    .notEmpty()
    .withMessage("Academic level is required.")
    .isLength({ max: 30 })
    .withMessage("Academic level is too long."),
];

const loginValidator = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email address is required.")
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail(),

  body("password")
    .isString()
    .withMessage("Password is required.")
    .notEmpty()
    .withMessage("Password cannot be empty."),
];

module.exports = {
  registerValidator,
  loginValidator,
};
