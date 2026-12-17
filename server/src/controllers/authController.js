import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import User from "../models/User.js";

const makeToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });

export async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email is already registered." });
    const user = await User.create({ name, email, password });
    res.status(201).json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (e) { next(e); }
}
export async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const user = await User.findOne({ email: req.body.email }).select("+password");
    if (!user || !(await user.comparePassword(req.body.password))) return res.status(401).json({ message: "Email or password is incorrect." });
    res.json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (e) { next(e); }
}
export async function me(req, res) { res.json({ user: publicUser(req.user) }); }