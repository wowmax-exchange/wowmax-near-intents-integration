/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'input');
const outputDir = path.join(__dirname, 'output');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

fs.readdir(inputDir, (err, files) => {
  if (err) {
    console.error('Ошибка чтения папки:', err);
    return;
  }

  files.forEach((file) => {
    const ext = path.extname(file).toLowerCase();
    if (ext === '.webp') {
      const inputFile = path.join(inputDir, file);
      const outputFile = path.join(outputDir, path.basename(file, ext) + '.png');

      sharp(inputFile)
        .png()
        .toFile(outputFile)
        .then(() => {
          console.log(`Конвертировано: ${file} -> ${path.basename(outputFile)}`);
        })
        .catch((err) => {
          console.error(`Ошибка конвертации файла ${file}:`, err);
        });
    }
  });
});
