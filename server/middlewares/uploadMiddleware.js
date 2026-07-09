import multer from 'multer';
import AppError from '../utils/AppError.js';

// हम इमेज को मेमोरी (RAM) में स्टोर करेंगे ताकि बाद में इसे क्लाउड या डेटाबेस में सेव किया जा सके
const multerStorage = multer.memoryStorage();

// यह चेक करेगा कि अपलोड की गई फ़ाइल सिर्फ एक इमेज (PNG/JPG) ही हो, कोई वायरस या PDF न हो
const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true);
  } else {
    cb(new AppError('Not an image! Please upload only images.', 400), false);
  }
};

const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});

// 'avatar' उस फील्ड का नाम है जिससे फ्रंटएंड से फोटो भेजी जाएगी
export const uploadUserPhoto = upload.single('avatar');