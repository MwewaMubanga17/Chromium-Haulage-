import express from "express";
import Asset from "../models/asset.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      vehicle,
      payload,
      type,
      rate,
      pricingUnit,
      availability,
      description,
    } = req.body;

    const newAsset = await Asset.create({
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
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "server error creating asset" });
  }
});

export default router;
