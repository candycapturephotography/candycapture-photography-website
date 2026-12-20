const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function compressAlbum() {
  const inputDir = './public/images/Album';
  const outputDir = './public/images/Album-compressed';
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  const files = fs.readdirSync(inputDir);
  let count = 0;
  let totalOriginal = 0;
  let totalCompressed = 0;
  
  console.log('\n========== Compressing ALBUM ==========');
  
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
    
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, file);
    
    try {
      const stats = fs.statSync(inputPath);
      const sizeMB = stats.size / (1024 * 1024);
      totalOriginal += sizeMB;
      
      console.log(`[${count + 1}] ${file} (${sizeMB.toFixed(2)} MB)`);
      
      await sharp(inputPath)
        .resize(1920, 1280, { 
          fit: 'inside', 
          withoutEnlargement: true 
        })
        .jpeg({ quality: 85, progressive: true })
        .toFile(outputPath);
      
      const compressedStats = fs.statSync(outputPath);
      const compressedMB = compressedStats.size / (1024 * 1024);
      totalCompressed += compressedMB;
      
      console.log(`    → ${compressedMB.toFixed(2)} MB (saved ${(sizeMB - compressedMB).toFixed(2)} MB)`);
      count++;
    } catch (error) {
      console.error(`Error processing ${file}:`, error.message);
    }
  }
  
  console.log(`\nAlbum: ${totalOriginal.toFixed(2)} MB → ${totalCompressed.toFixed(2)} MB`);
  console.log(`SAVED: ${(totalOriginal - totalCompressed).toFixed(2)} MB`);
  console.log('\nNow replacing original files...');
  
  // Replace original files
  for (const file of fs.readdirSync(outputDir)) {
    fs.copyFileSync(
      path.join(outputDir, file),
      path.join(inputDir, file)
    );
  }
  
  // Remove compressed folder
  fs.rmSync(outputDir, { recursive: true, force: true });
  
  console.log('✅ Album images compressed and replaced!');
}

compressAlbum().catch(console.error);
