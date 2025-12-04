const multer = require('multer');
const fs = require('fs');
const path = require('path');

const FILE_TYPE_MAP = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/jpg': 'jpg',
    'application/pdf': 'pdf',
    'image/webp': 'webp'
};

const uploadFolder = path.join(__dirname, '../public/image');

// ถ้าไม่มีโฟลเดอร์ ให้สร้างอัตโนมัติ
if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const isValid = FILE_TYPE_MAP[file.mimetype];
        let uploadError = isValid ? null : new Error('Invalid file type');
        cb(uploadError, uploadFolder);
    },

    filename: (req, file, cb) => {
        // สร้างชื่อไฟล์แบบใหม่
        const ext = FILE_TYPE_MAP[file.mimetype];
        const newName = `img_${Date.now()}.${ext}`;
        cb(null, newName);
    }
});

const uploadOption = multer({ storage });

module.exports = uploadOption;
