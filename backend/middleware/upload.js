import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: "uploads/tests",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const uploadTestImage = multer({ storage });
