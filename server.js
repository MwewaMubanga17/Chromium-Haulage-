import express from "express";
import mongoose from "mongoose";
import assestRoutes from "./routes/assetRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import "./db.js";
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors());

app.use("/api/assets", assestRoutes);

app.use("/api/auth", authRoutes);



const port = process.env.PORT || 5000;

app.listen(port, () => console.log("Server running successfully!!"));
