import express from 'express';
import {getAllColors, addColor, updateColor, deleteColor} from '../controllers/colorsController.js'

const router = express.Router();

router.get('/', getAllColors);

router.post('/', addColor);

router.put('/:id', updateColor);

router.delete('/:id', deleteColor);

export default router;