import fs from "fs";
import path from "path";
import multer from "multer";

const uploadsRoot = path.join(process.cwd(), "uploads");

// Create upload folders automatically
fs.mkdirSync(path.join(uploadsRoot, "audio"), {
  recursive: true,
});

fs.mkdirSync(path.join(uploadsRoot, "video"), {
  recursive: true,
});

fs.mkdirSync(path.join(uploadsRoot, "images"), {
  recursive: true,
});

const storage = multer.diskStorage({
  destination(req, file, cb) {
    // Audio
    if (file.mimetype.startsWith("audio/")) {
      return cb(null, path.join(uploadsRoot, "audio"));
    }

    // Video
    if (file.mimetype.startsWith("video/")) {
      return cb(null, path.join(uploadsRoot, "video"));
    }

    // Image
    if (file.mimetype.startsWith("image/")) {
      return cb(null, path.join(uploadsRoot, "images"));
    }

    return cb(new Error("Unsupported file type"));
  },

  filename(req, file, cb) {
    const ext = path.extname(file.originalname);

    cb(
      null,
      `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`
    );
  },
});

export const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100 MB
  },
  fileFilter(req, file, cb) {
    const allowedTypes = [
      "audio/",
      "video/",
      "image/",
    ];

    const isAllowed = allowedTypes.some((type) =>
      file.mimetype.startsWith(type)
    );

    if (!isAllowed) {
      return cb(
        new Error(
          "Only audio, video and image files are allowed"
        )
      );
    }

    cb(null, true);
  },
});