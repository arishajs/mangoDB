import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/users", studentRoutes);


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
    });


app.listen(process.env.PORT || 5000, () => {
    console.log("Server is running at port 5000");
});