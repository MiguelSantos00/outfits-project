import express from 'express';
import multer from 'multer';
import {getAllClothes, getClothingItemById, addClothingItem, deleteClothingItemById} from '../controllers/clothesController.js'

const upload = multer({ dest: 'uploads/' });

const router = express.Router();

router.get('/', getAllClothes);

router.post('/', upload.single('image'), addClothingItem);

router.get('/:id', getClothingItemById);

router.delete('/:id', deleteClothingItemById);

export default router;