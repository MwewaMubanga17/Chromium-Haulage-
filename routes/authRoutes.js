import express from "express";
import bcrypt from "bcryptjs";
import FleetManager from "../models/fleetmanager.js";
import User from "../models/user.js";

const router = express.Router();

/**
 * POST /api/auth/fleet-manager/register
 * Registers a new FleetManager and securely hashes their password before saving.
 */
router.post("/fleet-manager/register", async (req, res) => {
  try {
    const { name, companyName, email, password, phone } = req.body;

    // 1. Check if a FleetManager with this email already exists
    const existingManager = await FleetManager.findOne({ email });
    if (existingManager) {
      return res
        .status(400)
        .json({ success: false, message: "Email is already registered." });
    }
    // 2. Generate a salt (10 rounds) and hash the plain-text password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Save the FleetManager with the hashed password (never plain text)
    const newManager = await FleetManager.create({
      name,
      companyName,
      email,
      password: hashedPassword,
      phone,
    });

    // 4. Return safe manager data (excluding password)
    return res.status(201).json({
      success: true,
      data: {
        _id: newManager._id,
        name: newManager.name,
        companyName: newManager.companyName,
        email: newManager.email,
        walletBalance: newManager.walletBalance,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/auth/fleet-manager/login
 * Verifies a FleetManager's email and compares plain password against stored hash.
 */
router.post("/fleet-manager/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const manager = await FleetManager.findOne({ email });
    if (!manager) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    // Compare incoming plain password against the hashed password in MongoDB
    const isMatch = await bcrypt.compare(password, manager.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    return res.status(200).json({
      success: true,
      data: {
        _id: manager._id,
        name: manager.name,
        companyName: manager.companyName,
        email: manager.email,
        walletBalance: manager.walletBalance,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/auth/user/register
 * Registers a new Customer (User) with a hashed password.
 */
router.post("/user/register", async (req, res) => {
  try {
    const { name, email, password, phone, companyOrProject } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "Email is already registered." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      companyOrProject,
    });

    return res.status(201).json({
      success: true,
      data: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        companyOrProject: newUser.companyOrProject,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
