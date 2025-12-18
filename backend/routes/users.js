const express = require('express');
const router = express.Router();
const pool = require('../db');

// POST /api/users/create - Create User
router.post('/create', async (req, res) => {
  const { username, password } = req.body;
  try {
    await pool.query(`CREATE USER '${username}'@'localhost' IDENTIFIED BY '${password}'`);
    res.json({ message: 'User created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/users/drop - Drop User
router.post('/drop', async (req, res) => {
  const { username } = req.body;
  try {
    await pool.query(`DROP USER '${username}'@'localhost'`);
    res.json({ message: 'User dropped' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/users/grant - Grant Privileges
router.post('/grant', async (req, res) => {
  const { username, dbName, privileges } = req.body; // privileges: e.g., 'INSERT, DELETE'
  try {
    await pool.query(`GRANT ${privileges} ON ${dbName}.* TO '${username}'@'localhost'`);
    await pool.query('FLUSH PRIVILEGES');
    res.json({ message: 'Privileges granted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/users/revoke - Revoke Privileges
router.post('/revoke', async (req, res) => {
  const { username, dbName, privileges } = req.body;
  try {
    await pool.query(`REVOKE ${privileges} ON ${dbName}.* FROM '${username}'@'localhost'`);
    await pool.query('FLUSH PRIVILEGES');
    res.json({ message: 'Privileges revoked' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;