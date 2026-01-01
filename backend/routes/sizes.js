import express from 'express';
import {getAllSizeTypes, getAllSizesByType} from '../controllers/sizesController.js'

const router = express.Router();

router.get('/', getAllSizeTypes);
router.get('/type/:type', getAllSizesByType);


export default router;