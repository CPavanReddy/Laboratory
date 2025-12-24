import Package from "../models/Package.js";

export const getAllPackages = async (req, res) => {
  const packages = await Package.find();
  res.json(packages);
};

export const createPackage = async (req, res) => {
  const pkg = await Package.create(req.body);
  res.json(pkg);
};

export const updatePackage = async (req, res) => {
  const updated = await Package.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

export const deletePackage = async (req, res) => {
  await Package.findByIdAndDelete(req.params.id);
  res.json({ message: "Package deleted" });
};

export const getPublicActivePackages = async (req, res) => {
  const packages = await Package.find({ status: "active" });
  res.json(packages);
};
