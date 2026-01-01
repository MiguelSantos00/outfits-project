import express from 'express';
import util from 'util';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const execAsync = util.promisify(exec);

router.post('/', async (req, res) => {
    try {
        const { imageData, fileName } = req.body;
        
        if (!imageData) {
            return res.status(400).json({ success: false, message: 'Image data required' });
        }

        // Create temp directory if it doesn't exist
        const tempDir = path.join(__dirname, '../temp');
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }

        // Save base64 to temp file
        const inputPath = path.join(tempDir, `input_${Date.now()}.png`);
        const outputPath = path.join(tempDir, `output_${Date.now()}.png`);
        
        const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
        fs.writeFileSync(inputPath, Buffer.from(base64Data, 'base64'));
        
        // Use venv Python
        const pythonScript = path.join(__dirname, '../utils/removeBackground.py');
        const pythonExe = path.join(__dirname, '../venv/Scripts/python.exe');
        const command = `"${pythonExe}" "${pythonScript}" "${inputPath}" "${outputPath}"`;
        
        console.log('Running command:', command);
        await execAsync(command);

        // Read output file and convert to base64
        const outputData = fs.readFileSync(outputPath);
        const outputBase64 = outputData.toString('base64');

        // Clean up temp files
        fs.unlinkSync(inputPath);
        fs.unlinkSync(outputPath);

        res.json({ 
            success: true, 
            outputPath: `data:image/png;base64,${outputBase64}`
        });
    } catch (err) {
        console.error('Background removal error:', err);
        res.status(500).json({ success: false, message: err.message });
    }
});

export default router;