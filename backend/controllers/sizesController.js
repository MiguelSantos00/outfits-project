import { query } from '../utils/connectToDB.js';
import { createError } from '../utils/error.js';

export async function getAllSizeTypes(req, res, next) {
    try {
        const sizeTypes =  await query('SELECT * FROM sizes');
        res.status(200).json(sizeTypes.rows);
    } catch (error) {
        console.error('Error fetching size types:', error);
        return next(createError(400, 'could not fetch size types'));
    }
}

export async function getAllSizesByType(req, res, next) {
    try {
        const type = req.params.type;
        const sizes =  await query('SELECT * FROM sizes WHERE type = $1', [type]);
        res.status(200).json(sizes.rows);
    } catch (error) {
        console.error('Error fetching sizes by type:', error);
        return next(createError(400, 'could not fetch sizes by type'));
    }
}