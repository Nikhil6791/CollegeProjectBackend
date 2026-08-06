import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png/;
  const mimetype = allowed.test(file.mimetype);
  const ext = allowed.test(file.originalname.split('.').pop().toLowerCase());
  if (mimetype && ext) return cb(null, true);
  cb(new Error('Only jpg, jpeg, png allowed'));
};

export const uploadSingle = (field = 'image') => multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter }).single(field);
