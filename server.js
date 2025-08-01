const express = require('express');
const { createImageFolder } = require('./utils/folderUtils');
const imageToPdfRoute = require('./routes/imageToPdfRoute');

const app = express();
const PORT = 5000;

// Create image upload folder
createImageFolder();

// Route for image-to-PDF
app.use('/convert-images', imageToPdfRoute);

app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
});
