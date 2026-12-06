import multer from "multer";

const allowedTypes = ["image/png", "image/jpeg", "application/pdf"];

// multer reads the file out of a multipart/form-data request
const upload = multer({
  storage: multer.memoryStorage(),       // keep the file in memory -> req.file.buffer
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      const error = new Error("Only PNG, JPG and PDF files are allowed");
      error.status = 400;
      cb(error);
    }
  },
});

export default upload;
