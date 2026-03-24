import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import itemRoutes from "./routes/itemRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API working ✅");
});

mongoose.connect("mongodb://127.0.0.1:27017/menuApp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/item", itemRoutes);   

app.listen(8080 , () => {
  console.log("Server running on http://localhost:8080");
});