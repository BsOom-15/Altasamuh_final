import multer from "multer";
import path from "path";
import fs from "fs";

const avatarsFolder = "uploads/avatars/";

// تأكد من وجود المجلد
if (!fs.existsSync(avatarsFolder)) fs.mkdirSync(avatarsFolder, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, avatarsFolder),
  filename: (req, file, cb) => cb(Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });
export default upload;
