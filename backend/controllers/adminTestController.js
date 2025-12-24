import Test from "../models/Test.js";

export const getAllTests = async (req, res) => {
  const tests = await Test.find();
  res.json(tests);
};

export const createTest = async (req, res) => {
  const test = await Test.create(req.body);
  res.json(test);
};

export const updateTest = async (req, res) => {
  const updated = await Test.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

export const deleteTest = async (req, res) => {
  await Test.findByIdAndDelete(req.params.id);
  res.json({ message: "Test deleted" });
};

export const getPublicActiveTests = async (req, res) => {
  const tests = await Test.find({ status: "active" });
  res.json(tests);
};
