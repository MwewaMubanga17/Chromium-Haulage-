import mongoose from 'mongoose';

const { Schema } = mongoose;

const fleetManagerSchema = new Schema(
    {
        name: {
            type: String,
            required: [true, "Manager full name is required"],
            trim: true,
        }, 

        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: [true, "Password is required"],
        },

        phone: {
            type: String,
            trim: true,
            default: "",
        },

        walletBalance: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    { timestamp: true }
);

const FleetManager = mongoose.model("FleetManager", fleetManagerSchema)
export default FleetManager;