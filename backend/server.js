const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// Import routes (we'll define them next)
const dbRoutes = require('./routes/databases');
const backupRoutes = require('./routes/backups');
const userRoutes = require('./routes/users');

app.use('/api/databases', dbRoutes);
app.use('/api/backups', backupRoutes);
app.use('/api/users', userRoutes);

app.listen(3000, () => console.log('Backend running on port 3000'));