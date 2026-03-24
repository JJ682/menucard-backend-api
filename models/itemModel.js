import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  menuId: String
});


const itemModel = mongoose.model("Item", itemSchema);

export default itemModel;