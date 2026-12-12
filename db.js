import mongoose from "mongoose";

import dotenv from "dotenv";

dotenv.config();

const mongoURL = process.env.DB_URL;

mongoose.connect(mongoURL);

var connection = mongoose.connection;

connection.on("error", () => {
  console.log("Mongo DB connection failed!!");
});

connection.on("open", () => {
  console.log("Mongo DB connection Successful!!");
});

export default mongoose;