import { query } from './connectToDB.js';
import {
  createClothingNamesTableQuery,
  createClothesColorTableQuery,
  createClothesTypeQuery,
  createClothesSizesTableQuery,
  createClothesTableQuery,
  createOutfitsTableQuery,
  populateClothesSizesQuery,
  populateClothingNamesQuery,
  populateColorsQuery
} from './sqlQuery.js';

export async function initDB() {
  try {
    // 1. Create enum type FIRST
    await query(createClothesTypeQuery);

    // 2. Create tables (in order)
    await query(createClothesSizesTableQuery);
    await query(createClothingNamesTableQuery);
    await query(createClothesColorTableQuery);
    await query(createClothesTableQuery);
    await query(createOutfitsTableQuery);

    // 3. Populate data
    await query(populateClothesSizesQuery);
    await query(populateClothingNamesQuery);
    await query(populateColorsQuery);

    console.log('Database initialized');
  } catch (err) {
    console.error('Database initialization failed:', err);
    throw err;
  }
}