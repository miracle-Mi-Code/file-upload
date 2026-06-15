require('dotenv').config();
const express = require('express');
const { upload, cloudinary } = require('./config/cloudinary');

const app = express();
app.use(express.json());

// Upload Endpoint
app.post('/api/upload', upload.single('file'), async (req, res, next) => {
  try {
    // Check if file is provided
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please select a file to upload.' });
    }

    // Convert buffer stream directly to Cloudinary upload
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: 'student_asst_uploads' }, // Custom folder name on Cloudinary
      (error, result) => {
        if (error) {
          return res.status(500).json({ success: false, message: 'Cloudinary upload failed.', error });
        }
        
        // Return successful response with public_id and secure_url
        res.status(200).json({
          success: true,
          message: 'File uploaded successfully!',
          data: {
            public_id: result.public_id,
            secure_url: result.secure_url,
          },
        });
      }
    );

    // Write the file buffer to the upload stream
    uploadStream.end(req.file.buffer);

  } catch (error) {
    next(error);
  }
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  // Catch Multer explicit errors (like limit failures)
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: 'File is too large! Maximum limit is 5MB.' });
  }
  
  // Catch custom filter errors (wrong mime types)
  if (err.message.includes('Only images')) {
    return res.status(400).json({ success: false, message: err.message });
  }

  // Fallback generic error
  res.status(500).json({
    success: false,
    message: err.message || 'An internal server error occurred.',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
