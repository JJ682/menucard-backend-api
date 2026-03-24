import Menu from "../models/menuModel.js";


export const createMenu = async (req, res) => {
  console.log("CREATE MENU HIT");  
  try {
    const menu = new Menu(req.body);
    await menu.save();
    res.status(201).json(menu);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};


export const getMenus = async (req, res) => {
  try {
    const menus = await Menu.find();
    res.json(menus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getNestedMenus = async (req, res) => {
  try {
    const menus = await Menu.find();

    const buildTree = (parentId = null) => {
      return menus
        .filter(menu => String(menu.parentId) === String(parentId))
        .map(menu => ({
          ...menu._doc,
          children: buildTree(menu._id)
        }));
    };

    const tree = buildTree(null);
    res.json(tree);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};