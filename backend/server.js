import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import clothesRoutes from './routes/clothes.js';
import clothesColorsRoutes from './routes/colors.js';
import clothesNamesRoutes from './routes/names.js';
import outfitsRoutes from './routes/outfits.js';
import sizesRoutes from './routes/sizes.js';
import { initDB } from './utils/initDB.js';

import dropTableRoute from './routes/dropTables.js';
import removeBackgroundRoute from './routes/removeBackground.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

const corsOptions = {
    origin: '*',
};

app.use(cors(corsOptions));
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// serve static files from uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use("/api/clothes", clothesRoutes);
app.use("/api/colors", clothesColorsRoutes);
app.use("/api/names", clothesNamesRoutes);
app.use("/api/outfits", outfitsRoutes);
app.use("/api/sizes", sizesRoutes);

app.use("/api/dropTables", dropTableRoute);
app.use("/api/removeBg", removeBackgroundRoute);


app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Something went wrong';
    res.status(status).json({
        success: false,
        status,
        message,
    });
});

(async () => {
  try {
    await initDB(); // run once at startup
    app.listen(PORT, () => {
      console.log('Server is running on http://localhost:' + PORT);
    });
  } catch (err) {
    console.error('Failed to start server due to DB init error');
    process.exit(1);
  }
})();