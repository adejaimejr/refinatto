import sharp from 'sharp';
import path from 'path';

const inputPath = 'attached_assets/Principal_1770896489900.jpg';
const outputPath = 'attached_assets/hero_refinatto_v2.webp';

sharp(inputPath)
  .webp({ quality: 80 })
  .toFile(outputPath)
  .then(() => console.log('Conversion complete'))
  .catch(err => {
    console.error('Error converting image:', err);
    process.exit(1);
  });
