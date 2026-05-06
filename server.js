const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all origins
app.use(cors({
    origin: ['https://earnest-heart-production-08db.up.railway.app', 'http://localhost:3000', 'http://localhost:8080'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
    credentials: true
}));

// Serve static files from the current directory
app.use(express.static(__dirname));
app.use(express.json());

// Serve admin.html for the root route (entry point)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// Serve index.html for the home route
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Generate certificate endpoint
app.post('/generate-certificate', async (req, res) => {
  try {
    const {
      projectCode,
      fullName,
      fatherName,
      cnic,
      address,
      date,
      latitude,
      longitude,
      deceasedName
    } = req.body;

    // For now, return a simple PDF response
    // In a real implementation, you would use a PDF library like puppeteer or jsPDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="certificate_${projectCode}.pdf"`);
    
    // Simple PDF content (you should replace this with actual PDF generation)
    const pdfContent = `
Certificate Generation Request
Project Code: ${projectCode}
Full Name: ${fullName}
Father Name: ${fatherName}
CNIC: ${cnic}
Address: ${address}
Date: ${date}
Location: ${latitude}, ${longitude}
Deceased Name: ${deceasedName}
    `;
    
    res.send(Buffer.from(pdfContent));
  } catch (error) {
    console.error('Error generating certificate:', error);
    res.status(500).json({ error: 'Failed to generate certificate' });
  }
});

// Handle all other routes by serving admin.html (for SPA routing if needed)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
