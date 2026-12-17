import express from "express";

import {
  createApplication,
  getApplications,
  getApplication,
  updateApplication,
  deleteApplication,
} from "../controllers/applicationController.js";

import { protect } from "../middleware/authMiddleware.js";

import {
  createApplicationValidation,
  updateApplicationValidation,
} from "../validators/applicationValidator.js";

import { validateRequest } from "../validators/authValidator.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getApplications)
  .post(
    createApplicationValidation,
    validateRequest,
    createApplication
  );

router
  .route("/:id")
  .get(getApplication)
  .put(
    updateApplicationValidation,
    validateRequest,
    updateApplication
  )
  .delete(deleteApplication);

export default router;