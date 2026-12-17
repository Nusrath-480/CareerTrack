import { body } from "express-validator";

const applicationFields = (isUpdate = false) => [
  (isUpdate ? body("company").optional() : body("company"))
    .isString()
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage("Enter a valid company name"),

  (isUpdate ? body("position").optional() : body("position"))
    .isString()
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage("Enter a valid job position"),

  body("location")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 100 }),

  body("jobType")
    .optional()
    .isIn(["Full-time", "Part-time", "Internship", "Contract"])
    .withMessage("Invalid job type"),

  body("status")
    .optional()
    .isIn([
      "Applied",
      "Assessment",
      "Interview",
      "Offer",
      "Rejected",
      "Withdrawn",
    ])
    .withMessage("Invalid application status"),

  body("appliedDate")
    .optional()
    .isISO8601()
    .withMessage("Invalid application date"),

  body("jobLink")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 2048 })
    .bail()
    .custom((value) => {
      if (value === "") return true;

      try {
        const url = new URL(value);
        return ["http:", "https:"].includes(url.protocol);
      } catch {
        return false;
      }
    })
    .withMessage("Enter a valid HTTP or HTTPS URL"),

  body("notes")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 2000 }),
];

export const createApplicationValidation = applicationFields();

export const updateApplicationValidation = applicationFields(true);