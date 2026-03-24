import express from "express";
import itemModel from "../models/itemModel.js";

const router = express.Router();

// ✅ CREATE (NO IMAGE)
router.post("/", async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const item = new itemModel({
      name: req.body.name,
      price: req.body.price,
      menuId: req.body.menuId
    });

    await item.save();

    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET
router.get("/", async (req, res) => {
  const items = await itemModel.find();
  res.json(items);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await itemModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;