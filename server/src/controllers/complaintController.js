import { validationResult } from "express-validator";
import Complaint from "../models/Complaint.js";

export async function listComplaints(req, res, next) {
  try {
    const filter = req.user.role === "admin" ? {} : { createdBy: req.user._id };
    if (req.query.status && ["Open", "In Progress", "Resolved", "Rejected"].includes(req.query.status)) filter.status = req.query.status;
    const complaints = await Complaint.find(filter).populate("createdBy", "name email").sort({ createdAt: -1 });
    res.json({ complaints });
  } catch (e) { next(e); }
}
export async function createComplaint(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const complaint = await Complaint.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ complaint });
  } catch (e) { next(e); }
}
export async function updateComplaint(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found." });
    if (req.user.role !== "admin" && complaint.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "You cannot update this complaint." });
    if (req.user.role !== "admin" && complaint.status !== "Open")
      return res.status(403).json({ message: "Only open complaints can be edited by their owner." });
    const allowed = req.user.role === "admin" ? ["title", "description", "category", "priority", "status"] : ["title", "description", "category", "priority"];
    allowed.forEach(key => { if (req.body[key] !== undefined) complaint[key] = req.body[key]; });
    await complaint.save();
    res.json({ complaint });
  } catch (e) { next(e); }
}
export async function deleteComplaint(req, res, next) {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found." });
    if (req.user.role !== "admin" && complaint.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "You cannot delete this complaint." });
    await complaint.deleteOne();
    res.json({ message: "Complaint deleted." });
  } catch (e) { next(e); }
}
export async function dashboardStats(req, res, next) {
  try {
    const filter = req.user.role === "admin" ? {} : { createdBy: req.user._id };
    const [total, open, progress, resolved] = await Promise.all([
      Complaint.countDocuments(filter), Complaint.countDocuments({ ...filter, status: "Open" }),
      Complaint.countDocuments({ ...filter, status: "In Progress" }), Complaint.countDocuments({ ...filter, status: "Resolved" })
    ]);
    res.json({ total, open, inProgress: progress, resolved });
  } catch (e) { next(e); }
}