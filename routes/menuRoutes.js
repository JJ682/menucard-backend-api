import express from "express";
import { createMenu, getMenus, getNestedMenus } from "../controllers/menuController.js";

const router = express.Router();

router.post("/", createMenu);
router.get("/", getMenus);
router.get("/nested", getNestedMenus);

export default router;