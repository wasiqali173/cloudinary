import express from "express";
import fs from "fs";
import upload from "../middleware/upload.js";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);

    // remove local file
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      url: result.secure_url,
    });

  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

export default router;
