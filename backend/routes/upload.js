// routes/upload.js
// Media upload with Cloudflare R2 (priority), optional AWS S3, and Local / Railway Volume fallback

const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");

// Local / Railway Volume uploads directory (matches server.js)
const localUploadsDir =
  process.env.UPLOADS_DIR || path.join(__dirname, "..", "..", "frontend", "uploads");
if (!fs.existsSync(localUploadsDir)) {
  fs.mkdirSync(localUploadsDir, { recursive: true });
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// Cloud storage client: Cloudflare R2 first, optional AWS S3 fallback
let cloudClient = null;
let cloudBucket = null;
let cloudPublicUrlBase = null;
let cloudProvider = null;

if (process.env.R2_ENDPOINT && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY) {
  cloudProvider = "Cloudflare R2";
  cloudBucket = process.env.R2_BUCKET_NAME || "diwanet-media";
  cloudPublicUrlBase = (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");
  cloudClient = new S3Client({
    region: process.env.R2_REGION || "auto",
    endpoint: process.env.R2_ENDPOINT,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY
    }
  });
} else if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && process.env.AWS_S3_BUCKET) {
  const region = process.env.AWS_REGION || "us-east-1";
  cloudProvider = "AWS S3";
  cloudBucket = process.env.AWS_S3_BUCKET;
  cloudPublicUrlBase = `https://${cloudBucket}.s3.${region}.amazonaws.com`;
  cloudClient = new S3Client({
    region,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
  });
}

// POST /api/upload
router.post("/", (req, res) => {
  upload.single("file")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No file uploaded." });
    }

    const rawExt = path.extname(req.file.originalname || "").toLowerCase().replace(/[^a-z0-9.]/g, "");
    const ext = rawExt || ".bin";
    const fileName = `${Date.now()}-${crypto.randomUUID()}${ext}`;
    const key = `uploads/${fileName}`;

    // 1. Try Cloudflare R2 (or AWS S3 if configured)
    if (cloudClient && cloudBucket && cloudPublicUrlBase) {
      try {
        await cloudClient.send(
          new PutObjectCommand({
            Bucket: cloudBucket,
            Key: key,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
          })
        );
        return res.json({ success: true, url: `${cloudPublicUrlBase}/${key}` });
      } catch (cloudErr) {
        console.error(`[Upload] ${cloudProvider} failed, falling back to local storage:`, cloudErr.message);
      }
    }

    // 2. Fallback to local / Railway Volume directory
    try {
      const localPath = path.join(localUploadsDir, fileName);
      fs.writeFileSync(localPath, req.file.buffer);
      return res.json({ success: true, url: `/uploads/${fileName}` });
    } catch (localErr) {
      console.error("[Upload] Local storage error:", localErr.message);
      return res.status(500).json({ success: false, error: localErr.message });
    }
  });
});

module.exports = router;
