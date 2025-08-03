const item = require('../models/item')


const saveItem = async (req, res) => {
  try {
    const { title, description, price, validity } = req.body;

    if (!title || !price || !validity) {
      return res.status(401).json({ message: "Fill all required fields" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }
    const imagePath = req.file.path;
    console.log("imagePath",imagePath);

    const newItem = new item({
      image: imagePath,
      title,
      description,
      price,
      validity,
    });

    await newItem.save();
    console.log("Items saved successfully");
    res.json({ message: "Item saved" });
  } catch (e) {
    console.error("Error in signup controller", e.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
const getItem = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10; // Default to 10 items per page
    const skip = (page - 1) * limit;
    const totalItems = await item.countDocuments(); // Total number of items
    const items = await item.find().skip(skip).limit(limit);
    res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(totalItems / limit),
      totalItems,
      items,
     });
  } catch (e) {
    console.error("Error in fetching data",e.message)
    }
}

module.exports = { saveItem, getItem };