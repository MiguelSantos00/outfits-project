import { query } from "../utils/connectToDB.js";
import { 
    getAllClothesQuery, 
    insertClothingItemQuery,
    getClothingItemByIdQuery,
    deleteClothingItemByIdQuery,
} from "../utils/sqlQuery.js"
import { createError } from "../utils/error.js";
import fs from 'fs';
import path from 'path';

export async function getAllClothes(req, res, next) {
    try {
        const clothes =  await query(getAllClothesQuery);
        res.status(200).json(clothes.rows);
    } catch (error) {
        console.error('Error fetching clothes:', error);
        return next(createError(400, 'could not fetch clothes'));
    }
}

export async function addClothingItem(req, res, next) {
    try {
        if (!req.file) {
            return next(createError(400, 'No image uploaded'));
        }
        const { name_id, size_id, color_id, brand } = req.body;

        if (!name_id || !size_id || !color_id) {
            fs.unlinkSync(req.file.path);
            return next(createError(400, 'Missing required fields'));
        }

        const image_url = `/uploads/${req.file.filename}`;

        const data = await query(insertClothingItemQuery, [name_id, size_id, color_id, image_url, brand ?? null]);
        res.status(201).json(data.rows[0]);
        
    } catch (error) {
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        console.log(error.message);
        return next(createError(400, error.message));
    }
}
export async function getClothingItemById(req, res, next) {
    try {
        const id = req.params.id;
        const data = await query( getClothingItemByIdQuery, [id]);
        if (!data.rows.length) {
            return next(createError(404, 'Clothing item not found'));
        }
        res.status(200).json(data.rows[0]);
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}     

export async function deleteClothingItemById(req, res, next) {
    try {
        const id = req.params.id;
    
        
        // First, get the clothing item to retrieve the image URL
        const clothingItem = await query(getClothingItemByIdQuery, [id]);
        if (!clothingItem.rows.length) {
            return next(createError(404, 'Clothing item not found'));
        }

        const imageUrl = clothingItem.rows[0].image_url;
        
        // Delete from database
        const data = await query(deleteClothingItemByIdQuery, [id]);
        
        // Delete the image file if it exists
        if (imageUrl && imageUrl.startsWith('/uploads/')) {
            const filePath = path.join(process.cwd(), 'uploads', path.basename(imageUrl));
            fs.unlink(filePath, (err) => {
                if (err) {
                    console.error('Error deleting image file:', err);
                }
            });
        }
        
        res.status(200).json({ message: 'Clothing item deleted successfully' });
    } catch (error) {
        console.log(error.message);
        return next(createError(400, error.message));
    }
}

