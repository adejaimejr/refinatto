import sharp from 'sharp';
import path from 'path';

const inputPath = 'attached_assets/WMA_2848.JPG_1770895855538.jpeg';
const outputPath = 'attached_assets/hero_refinatto.webp';

sharp(inputPath)
  .webp({ quality: 80 })
  .toFile(outputPath)
  .then(() => console.log('Conversion complete'))
  .catch(err => {
    console.error('Error converting image:', err);
    process.exit(1);
  });
