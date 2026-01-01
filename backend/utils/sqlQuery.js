export const createClothesTypeQuery = `
    DO $$ BEGIN
        CREATE TYPE clothes_type AS ENUM ('upper', 'lower', 'foot_wear', 'other');
    EXCEPTION
        WHEN duplicate_object THEN null;
    END $$;
`;


export const createClothesSizesTableQuery = `
    CREATE TABLE IF NOT EXISTS sizes (
      id SERIAL PRIMARY KEY,
      size TEXT NOT NULL,
      type clothes_type NOT NULL,
      UNIQUE (size, type)
    );
`;


export const createClothingNamesTableQuery = `
    CREATE TABLE IF NOT EXISTS clothing_names (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        type clothes_type NOT NULL,
        UNIQUE (name, type)
    );
`;

export const createClothesColorTableQuery = `
    CREATE TABLE IF NOT EXISTS colors (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        hex_code CHAR(7) NOT NULL
    );
`;

export const createClothesTableQuery = `
    CREATE TABLE IF NOT EXISTS clothes (
        id SERIAL PRIMARY KEY,
        name_id INTEGER NOT NULL REFERENCES clothing_names(id) ON DELETE RESTRICT,
        size_id INTEGER NOT NULL REFERENCES sizes(id),
        color_id INTEGER NOT NULL REFERENCES colors(id) ON DELETE RESTRICT,
        image_url TEXT NOT NULL,
        brand VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

export const getAllClothesQuery = `
    SELECT
      clothes.id,
      clothes.name_id,
      clothing_names.name AS clothing_name,
      sizes.size,
      sizes.type,
      clothes.color_id,
      colors.name     AS color_name,
      colors.hex_code AS color_hex,
      clothes.image_url,
      clothes.brand,
      clothes.created_at
    FROM clothes
    LEFT JOIN clothing_names ON clothes.name_id = clothing_names.id
    LEFT JOIN colors ON clothes.color_id = colors.id
    LEFT JOIN sizes ON clothes.size_id = sizes.id
    ORDER BY clothes.created_at DESC;
`;

export const insertClothingItemQuery = `
    INSERT INTO clothes (name_id, size_id, color_id, image_url, brand)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
`;

export const getClothingItemByIdQuery = `
    SELECT * FROM clothes WHERE id = $1;
`;

export const deleteClothingItemByIdQuery = `
    DELETE FROM clothes WHERE id = $1;
`;


export const createOutfitsTableQuery = `
  CREATE TABLE IF NOT EXISTS outfits (
    id SERIAL PRIMARY KEY,
    name TEXT,
    upper_id INTEGER NOT NULL REFERENCES clothes(id) ON DELETE RESTRICT,
    lower_id INTEGER NOT NULL REFERENCES clothes(id) ON DELETE RESTRICT,
    foot_wear_id INTEGER NOT NULL REFERENCES clothes(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- ensure the three referenced clothes are not the same item
    CONSTRAINT distinct_items CHECK (
      upper_id IS DISTINCT FROM lower_id
      AND upper_id IS DISTINCT FROM foot_wear_id
      AND lower_id IS DISTINCT FROM foot_wear_id
    ),
    -- optionally prevent duplicate outfits with same 3 items in same order
    CONSTRAINT unique_outfit_combo UNIQUE (upper_id, lower_id, foot_wear_id)
  );
`;

export const insertOutfitQuery = `
  INSERT INTO outfits (name, upper_id, lower_id, foot_wear_id)
  VALUES ($1, $2, $3, $4)
  RETURNING *;
`;

export const getAllOutfitsQuery = `
  SELECT 
    o.*,
    cn_top.name    AS top_name, 
    cn_bottom.name AS bottom_name, 
    cn_shoe.name   AS shoe_name
  FROM outfits o
  LEFT JOIN clothes c_top       ON o.upper_id = c_top.id
  LEFT JOIN clothes c_bottom    ON o.lower_id = c_bottom.id
  LEFT JOIN clothes c_shoe      ON o.foot_wear_id = c_shoe.id
  LEFT JOIN clothing_names cn_top    ON c_top.name_id = cn_top.id
  LEFT JOIN clothing_names cn_bottom ON c_bottom.name_id = cn_bottom.id
  LEFT JOIN clothing_names cn_shoe   ON c_shoe.name_id = cn_shoe.id
  ORDER BY o.created_at DESC;
`;

//--------------------------fix get outfit by id

export const getOutfitByIdQuery = `
  SELECT 
    o.id,
    o.name,
    o.created_at,

    -- TOP
    c_top.id        AS top_id,
    cn_top.name     AS top_name,
    c_top.size      AS top_size,
    c_top.type      AS top_type,
    c_top.image_url AS top_image,
    c_top.brand     AS top_brand,

    -- BOTTOM
    c_bottom.id        AS bottom_id,
    cn_bottom.name     AS bottom_name,
    c_bottom.size      AS bottom_size,
    c_bottom.type      AS bottom_type,
    c_bottom.image_url AS bottom_image,
    c_bottom.brand     AS bottom_brand,

    -- SHOES
    c_shoe.id        AS shoe_id,
    cn_shoe.name     AS shoe_name,
    c_shoe.size      AS shoe_size,
    c_shoe.type      AS shoe_type,
    c_shoe.image_url AS shoe_image,
    c_shoe.brand     AS shoe_brand

  FROM outfits o

  LEFT JOIN clothes c_top    ON o.upper_id = c_top.id
  LEFT JOIN clothes c_bottom ON o.lower_id = c_bottom.id
  LEFT JOIN clothes c_shoe   ON o.foot_wear_id = c_shoe.id

  LEFT JOIN clothing_names cn_top    ON c_top.name_id = cn_top.id
  LEFT JOIN clothing_names cn_bottom ON c_bottom.name_id = cn_bottom.id
  LEFT JOIN clothing_names cn_shoe   ON c_shoe.name_id = cn_shoe.id

  WHERE o.id = $1;
`;

export const deleteOutfitByIdQuery = `
  DELETE FROM outfits WHERE id = $1 RETURNING *;
`;

export const dropOutfitsTableQuery = `
    DROP TABLE IF EXISTS outfits CASCADE;
`;

export const dropClothesTableQuery = `
    DROP TABLE IF EXISTS clothes CASCADE;
`;

export const dropClothesSizesTableQuery = `
    DROP TABLE IF EXISTS sizes CASCADE;
`;

export const dropClothingNamesTableQuery = `
    DROP TABLE IF EXISTS clothing_names CASCADE;
`;

export const dropColorsTableQuery = `
    DROP TABLE IF EXISTS colors CASCADE;
`;

export const dropClothesTypeQuery = `
    DROP TYPE IF EXISTS clothes_type CASCADE;
`;

export const populateClothesSizesQuery = `
    INSERT INTO sizes (type, size) VALUES
    ('upper', 'XS'), ('upper', 'S'), ('upper', 'M'), ('upper', 'L'), ('upper', 'XL'),
    ('lower', '32'), ('lower', '34'), ('lower', '36'), ('lower', '38'), ('lower', '40'), 
    ('lower', '42'), ('lower', '44'), ('lower', '46'), ('lower', '48'), ('lower', '50'),
    ('foot_wear', '36'), ('foot_wear', '37'), ('foot_wear', '38'), ('foot_wear', '39'), ('foot_wear', '40'), 
    ('foot_wear', '41'), ('foot_wear', '42'), ('foot_wear', '43'), ('foot_wear', '44'), ('foot_wear', '45')
    ON CONFLICT (type, size) DO NOTHING;
`;


export const populateClothingNamesQuery = `
    INSERT INTO clothing_names (name, type) VALUES
    --cima
    ('Bodie', 'upper'),('Top', 'upper'),('Polo', 'upper'),('T-Shirt', 'upper'), ('Sweater', 'upper'), ('Camisola', 'upper'),

    --vestidos
    ('vestido midi', 'other'),('vestido mini', 'other'),('vestido maxi', 'other'),

    --baixo
    ('Calça Jeans', 'lower'),('Calça fato', 'lower'),('Shorts', 'lower'),('Saia', 'lower'),('Legging', 'lower'),

    --sapatos
    ('Tênis', 'foot_wear'),('Sapato Social', 'foot_wear'),('Bota', 'foot_wear'),('Sandália', 'foot_wear'),('Chinelo', 'foot_wear')
  

    ON CONFLICT (name) DO NOTHING;
`;

export const populateColorsQuery = `
    INSERT INTO colors (name, hex_code) VALUES
    ('Red', '#FF0000'),
    ('Green', '#00FF00'),
    ('Blue', '#0000FF'),
    ('Black', '#000000'),
    ('White', '#FFFFFF'),
    ('Yellow', '#FFFF00'),
    ('Purple', '#800080'),
    ('Orange', '#FFA500'),
    ('Pink', '#FFC0CB'),
    ('Gray', '#808080'),
    ('Brown', '#7B3F00'),
    ('Cyan', '#00FFFF'),
    ('Magenta', '#FF00FF'),
    ('Lime', '#00FF00'),
    ('Navy', '#000080'),
    ('Teal', '#008080'),
    ('Olive', '#808000')
    ON CONFLICT (name) DO NOTHING;
`;