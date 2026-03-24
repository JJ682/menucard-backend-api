import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "menu",
    default: null
  }
});

const Menu = mongoose.model("Menu", menuSchema);

export default Menu;   