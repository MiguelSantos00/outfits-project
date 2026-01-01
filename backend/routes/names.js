import express from 'express';
import {getAllNames, addName, updateName, deleteName, getNamesByType, getNamesById} from '../controllers/namesController.js'
const router = express.Router();

router.get('/', getAllNames);
router.post('/', addName);
router.put('/:id', updateName);
router.delete('/:id', deleteName);
router.get('/type/:type', getNamesByType);
router.get('/:id', getNamesById);

export default router;
