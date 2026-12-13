import mongoose from "mongoose";

const { Schema } = mongoose;

const assetSchema = new Schema(
  {
    name: {type: String, required: true, trim: true},
    email: {type: String, required: true, trim: true},
    password: {type: String, required:true},
    vehicle: { type: String, required: true, trim: true },
    payload: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    rate: { type: Number, required: true, min: 0 },
    pricingUnit: { type: String, default: "per_day" },
    availability: { type: String, trim: true },
    description: { type: String, trim: true },
  },
  { timestamps: true },
);

const Asset = mongoose.model("Asset", assetSchema);

export default Asset;
