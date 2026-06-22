export const uploadController = {
  upload(req, res) {
    let folder = "files";

    if (req.file.mimetype.startsWith("audio/")) {
      folder = "audio";
    } else if (req.file.mimetype.startsWith("video/")) {
      folder = "video";
    } else if (req.file.mimetype.startsWith("image/")) {
      folder = "images";
    }

    return res.status(200).json({
      success: true,
      data: {
        file_name: req.file.filename,
        url: `/uploads/${folder}/${req.file.filename}`,
      },
    });
  },
};