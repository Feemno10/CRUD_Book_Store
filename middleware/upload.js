const multer = require('multer');

const FILE_TYPE_MAP = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/jpg': 'jpg',
    'application/pdf': 'pdf',
    'image/webp': 'webp'
};

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const isValid = FILE_TYPE_MAP.hasOwnProperty(file.mimetype);
        let uploadError = new Error('Invalid File Type');
        if (isValid) uploadError = null;
        cb(uploadError, 'public/image');
    },
    filename: function (req, file, cb) {
        const fileName = file.originalname.split(' ').join('-');
        const extension = FILE_TYPE_MAP[file.mimetype];
        cb(null, `${fileName}-${Date.now()}.${extension}`);
    }
});

const uploadOption = multer({ storage: storage });
module.exports = uploadOption;
