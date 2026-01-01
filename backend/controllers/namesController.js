import { query } from "../utils/connectToDB.js";
import { createError } from "../utils/error.js";

export async function getAllNames(req, res, next) {
    try {
        const names =  await query('SELECT * FROM clothing_names');
        res.status(200).json(names.rows);
    } catch (error) {
        console.error('Error fetching names:', error);
        return next(createError(400, 'could not fetch names'));
    }
}

export async function addName(req, res, next) {
    try {
        const { name } = req.body;
        if (!name) {
            return next(createError(400, 'Missing required fields'));
        }
        const data = await query('INSERT INTO clothing_names (name) VALUES ($1) RETURNING *', [name]);
        res.status(201).json(data.rows[0]);
    }
    catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}
export async function updateName(req, res, next) {
    try {
        const id = req.params.id;
        const { name, type} = req.body;
        const data = await query('UPDATE clothing_names SET name = $1, type = $2 WHERE id = $3 RETURNING *', [name, type, id]);
        if (!data.rows.length) {
            return next(createError(404, 'Name not found'));
        }  
        res.status(200).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}
export async function deleteName(req, res, next) {
    try {
        const id = req.params.id;
        const data = await query('DELETE FROM clothing_names WHERE id = $1 RETURNING *', [id]);
        if (!data.rows.length) {
            return next(createError(404, 'Name not found'));
        }
        res.status(200).json({ message: 'Name deleted successfully' });
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}

export async function getNamesByType(req, res, next) {
    try {
        const type = req.params.type;   
        const names = await query(`
            SELECT *
            FROM clothing_names
            WHERE type = $1
        `, [type]);
        res.status(200).json(names.rows);
    } catch (error) {
        console.error('Error fetching names by type:', error);
        return next(createError(400, 'could not fetch names by type'));
    }
}

export async function getNamesById(req, res, next) {
    try {
        const id = req.params.id;
        const names =  await query('SELECT * FROM clothing_names WHERE id = $1', [id]);
        if (!names.rows.length) {
            return next(createError(404, 'Name not found'));
        }
        res.status(200).json(names.rows[0]);
    } catch (error) {
        console.error('Error fetching name by id:', error);
        return next(createError(400, 'could not fetch name by id'));
    }
}