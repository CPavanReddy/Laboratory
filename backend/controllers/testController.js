import Test from "../models/Test.js";

export const getTests = async (req, res) => {
  const tests = await Test.find().populate("category", "name");
  res.json(tests);
};

export const createTest = async (req, res) => {
  const test = await Test.create({
    ...req.body,
    image: req.file?.filename
  });
  res.json(test);
};
