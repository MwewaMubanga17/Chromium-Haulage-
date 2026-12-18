import express from "express";
import Asset from "../models/asset.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      fleetManager,
      vehicle,
      payload,
      type,
      rate,
      pricingUnit,
      availability,
      description,
    } = req.body;

    const newAsset = await Asset.create({
      fleetManager,
      vehicle,
      payload,
      type,
      rate: Number(rate),
      pricingUnit,
      availability,
      description,
    });

    return res.status(201).json({
      message: "Asset created successfully",
      data: newAsset,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(201).json({ message: error.message });
    }
    return res.status(500).json({ message: "server error creating asset" });
  }
});

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.availability) filter.availability = req.query.availability;

    const assets = await Asset.find(filter)
      .populate("fleetManager", "name companyName")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, data: assets });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});
export default router;
