import {query} from "../utils/connectToDB.js";
import {createError} from "../utils/error.js";
import {
    getAllOutfitsQuery,
    insertOutfitQuery,
    getOutfitByIdQuery,
    deleteOutfitByIdQuery
} from "../utils/sqlQuery.js";


export async function getAllOutfits(req, res, next) {
    try {
    
        const outfits =  await query(getAllOutfitsQuery);
        res.status(200).json(outfits.rows);
    } catch (error) {
        console.error('Error fetching outfits:', error);
        return next(createError(400, 'could not fetch outfits'));
    }
}
export async function addOutfit(req, res, next) {
    try {
        const { name, upper_id, lower_id, foot_wear_id } = req.body;

        // validate required fields
        if (!upper_id || !lower_id || !foot_wear_id) {
            return next(createError(400, 'Missing required fields: upper_id, lower_id, foot_wear_id'));
        }

        // ensure all three ids are distinct
        if (upper_id === lower_id || upper_id === foot_wear_id || lower_id === foot_wear_id) {
            return next(createError(400, 'upper_id, lower_id, and foot_wear_id must be different'));
        }

        // validate that each clothing item exists and has the correct type
        const topCheck = await query('SELECT id FROM clothes WHERE id = $1 AND type = $2', [upper_id, 'upper']);
        const bottomCheck = await query('SELECT id FROM clothes WHERE id = $1 AND type = $2', [lower_id, 'lower']);
        const shoeCheck = await query('SELECT id FROM clothes WHERE id = $1 AND type = $2', [foot_wear_id, 'foot_wear']);

        if (!topCheck.rows.length) {
            return next(createError(400, `upper_id ${upper_id} does not exist or is not of type 'upper'`));
        }
        if (!bottomCheck.rows.length) {
            return next(createError(400, `lower_id ${lower_id} does not exist or is not of type 'lower'`));
        }
        if (!shoeCheck.rows.length) {
            return next(createError(400, `foot_wear_id ${foot_wear_id} does not exist or is not of type 'foot_wear'`));
        }

        // insert outfit
        const data = await query(insertOutfitQuery, [name, upper_id, lower_id, foot_wear_id]);
        res.status(201).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}

export async function getOutfitById(req, res, next) {
    try {
        const id = req.params.id;
        const data = await query( getOutfitByIdQuery, [id]);
        if (!data.rows.length) {
            return next(createError(404, 'Outfit not found'));
        }
        res.status(200).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}

export async function deleteOutfitById(req, res, next) {
    try {
        const id = req.params.id;
        const data = await query( deleteOutfitByIdQuery, [id]);
        if (!data.rows.length) {
            return next(createError(404, 'Outfit not found'));
        }
        res.status(200).json({ message: 'Outfit deleted successfully' });
    }
    catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    } 
}