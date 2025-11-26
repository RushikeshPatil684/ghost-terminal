const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Admin route - checks for secret key in header
app.get('/admin', (req, res) => {
  const accessKey = req.headers['x-access'];
  
  if (accessKey === 'MKULTRA-1985') {
    res.json({
      status: 'ACCESS GRANTED',
      flag: 'FLAG{THE_UPSIDE_DOWN_DOOR_OPENS}',
      message: 'Welcome to the Upside Down...'
    });
  } else {
    res.status(403).json({
      status: 'ACCESS DENIED',
      message: 'Invalid credentials. Terminal security protocol engaged.'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Ghost Terminal online on port ${PORT}`);
});

