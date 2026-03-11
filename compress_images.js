import sharp from 'sharp';
import fs from 'fs';

async function compress() {
  const images = [
    { in: 'attached_assets/dr_melo_1766567392582.jpg', out: 'attached_assets/dr_melo_1766567392582.webp' },
    { in: 'attached_assets/generated_images/modern_endodontics_equipment.png', out: 'attached_assets/generated_images/modern_endodontics_equipment.webp' }
  ];

  for (const img of images) {
    if (fs.existsSync(img.in)) {
      console.log(`Compressing ${img.in}...`);
      await sharp(img.in)
        .webp({ quality: 80 })
        .toFile(img.out);
      console.log(`Created ${img.out}`);
    } else {
      console.log(`File not found: ${img.in}`);
    }
  }
}

compress().catch(console.error);
