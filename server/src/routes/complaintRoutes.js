import { Router } from "express";
import { body, param } from "express-validator";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { listComplaints, createComplaint, updateComplaint, deleteComplaint, dashboardStats } from "../controllers/complaintController.js";
const router = Router();
router.use(protect);
router.get("/stats", dashboardStats);
router.get("/", listComplaints);
router.post("/", [
  body("title").trim().isLength({ min: 5, max: 100 }).withMessage("Title must be 5–100 characters."),
  body("description").trim().isLength({ min: 10, max: 2000 }).withMessage("Description must be 10–2000 characters."),
  body("category").isIn(["Technical", "Billing", "Service", "Delivery", "Other"]).withMessage("Choose a valid category."),
  body("priority").optional().isIn(["Low", "Medium", "High"]).withMessage("Choose a valid priority.")
], createComplaint);
router.patch("/:id", [
  param("id").isMongoId().withMessage("Invalid complaint ID."),
  body("title").optional().trim().isLength({ min: 5, max: 100 }),
  body("description").optional().trim().isLength({ min: 10, max: 2000 }),
  body("category").optional().isIn(["Technical", "Billing", "Service", "Delivery", "Other"]),
  body("priority").optional().isIn(["Low", "Medium", "High"]),
  body("status").optional().isIn(["Open", "In Progress", "Resolved", "Rejected"])
], updateComplaint);
router.delete("/:id", param("id").isMongoId().withMessage("Invalid complaint ID."), deleteComplaint);
export default router;