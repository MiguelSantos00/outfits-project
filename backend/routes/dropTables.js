import express from 'express';
import { query } from '../utils/connectToDB.js';
import { createError } from '../utils/error.js';
import { 
    dropClothesSizesTableQuery,
    dropClothesTableQuery,
    dropColorsTableQuery,
    dropClothingNamesTableQuery,
    dropOutfitsTableQuery,
    dropClothesTypeQuery
} from '../utils/sqlQuery.js';

const router = express.Router();

router.delete('/', async (req, res, next) => {
    try {
        // drop tables in reverse dependency order
        await query(dropOutfitsTableQuery);
        await query(dropClothesTableQuery);
        await query(dropColorsTableQuery);
        await query(dropClothingNamesTableQuery);
        await query(dropClothesSizesTableQuery);
        await query(dropClothesTypeQuery);


        res.status(200).json({ message: 'All tables dropped successfully' });
    } catch (error) {
        console.error('Error dropping tables:', error);
        return next(createError(500, error.message));
    }
});

export default router;