import express from 'express';
import multer from 'multer';
import { addCar, getCarById } from '../controllers/carController.js';

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

// Routes
router.post('/add-car', upload.single('image'), addCar);
router.get('/:id', getCarById);

export default router;
