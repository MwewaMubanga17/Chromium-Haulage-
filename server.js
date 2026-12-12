import express from "express";
import mongoose from "mongoose";
import assestRoutes from "./routes/assetRoutes.js";
import "./db.js"
import cors from 'cors';

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.json());

app.use("/api/assets", assestRoutes);



const port = process.env.PORT || 5000;

app.listen(port, () => console.log("Server running successfully!!"));
