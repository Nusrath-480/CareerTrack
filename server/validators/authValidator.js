import { body, validationResult } from "express-validator";

export const registerValidation = [
  body("name")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ max: 100 })
    .withMessage("Name is too long"),

  body("email")
    .isEmail()
    .withMessage("Enter a valid email address")
    .trim()
    .toLowerCase(),

  body("password")
    .isString()
    .isLength({ min: 8 })
    .withMessage("Password must contain at least 8 characters")
    .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
    .withMessage("Password is too long"),
];

export const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Enter a valid email address")
    .trim()
    .toLowerCase(),

  body("password")
    .isString()
    .notEmpty()
    .withMessage("Password is required"),
];

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  next();
};