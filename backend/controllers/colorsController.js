import { query } from "../utils/connectToDB.js";
import { createError } from "../utils/error.js";

export async function getAllColors(req, res, next) {
    try {
        const colors =  await query('SELECT * FROM colors');
        res.status(200).json(colors.rows);
    } catch (error) {
        console.error('Error fetching colors:', error);
        return next(createError(400, 'could not fetch colors'));
    }
}

export async function addColor(req, res, next) {
    try {
        const { name, hex_code } = req.body;
        if (!name || !hex_code) {
            return next(createError(400, 'Missing required fields'));
        }
        const data = await query('INSERT INTO colors (name, hex_code) VALUES ($1, $2) RETURNING *', [name, hex_code]);
        res.status(201).json(data.rows[0]);
    }
    catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}

export async function updateColor(req, res, next) {
    try {
        const id = req.params.id;
        const { name, hex_code} = req.body;
        const data = await query('UPDATE colors SET name = $1, hex_code = $2 WHERE id = $3 RETURNING *', [name, hex_code, id]);
        if (!data.rows.length) {
            return next(createError(404, 'Color not found'));
        }
        res.status(200).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }  
}

export async function deleteColor(req, res, next) {
    try {
        const id = req.params.id;
        const data = await query('DELETE FROM colors WHERE id = $1 RETURNING *', [id]);
        if (!data.rows.length) {
            return next(createError(404, 'Color not found'));
        }

        res.status(200).json({ message: 'Color deleted successfully' });
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }  
}


