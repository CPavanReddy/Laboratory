import Category from "../models/Category.js";

export const getCategories = async (req, res) => {
  const categories = await Category.find({ status: "Active" });
  res.json(categories);
};

export const createCategory = async (req, res) => {
  const category = await Category.create(req.body);
  res.json(category);
};
