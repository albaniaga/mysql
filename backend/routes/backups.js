const { exec } = require('child_process');
const fs = require('fs-extra');

app.post('/backup', async (req, res) => {
  const { dbName } = req.body;
  const startTime = Date.now();
  exec(`mysqldump -u appuser -papppass ${dbName} > C:\\MySQLBackups\\${dbName}_backup.sql`, (err) => {
    if (err) return res.status(500).send('Backup failed');
    const size = fs.statSync(`C:\\MySQLBackups\\${dbName}_backup.sql`).size;
    res.json({ time: Date.now() - startTime, size });
  });
});