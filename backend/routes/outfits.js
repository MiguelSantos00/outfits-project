import express from 'express';

import {getAllOutfits, addOutfit, getOutfitById, deleteOutfitById} from '../controllers/outfitsController.js'

const router = express.Router();

router.get('/', getAllOutfits);
router.post('/', addOutfit);
router.get('/:id', getOutfitById);
router.delete('/:id', deleteOutfitById);

export default router;