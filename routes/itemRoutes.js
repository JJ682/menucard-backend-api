import express from "express";
import itemModel from "../models/itemModel.js";

const router = express.Router();

// ✅ CREATE ITEM
router.post("/", async (req, res) => {
  try {
    const item = new itemModel(req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET ITEMS (🔥 THIS WAS MISSING)
router.get("/", async (req, res) => {
  try {
    const items = await itemModel.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ DELETE ITEM
router.delete("/:id", async (req, res) => {
  try {
    await itemModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;