const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

exports.convertImagesToPDF = (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).send('No images uploaded.');
  }

  const pdfPath = path.join(__dirname, '..', 'output.pdf');
  const doc = new PDFDocument({ autoFirstPage: false });
  const stream = fs.createWriteStream(pdfPath);
  doc.pipe(stream);

  try {
    req.files.forEach(file => {
      const imagePath = file.path;
      const image = doc.openImage(imagePath);
      doc.addPage({ size: [image.width, image.height] });
      doc.image(imagePath, 0, 0);
    });

    doc.end();

    stream.on('finish', () => {
      console.log('PDF created at:', pdfPath);
      res.send('Images converted to PDF. File saved as output.pdf.');
    });
  } catch (err) {
    console.error('Conversion error:', err.message);
    res.status(500).send('Failed to convert images to PDF.');
  }
};
