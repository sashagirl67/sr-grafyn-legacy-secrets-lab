const express = require('express');
const pool = require('../db');

const router = express.Router();
router.get('/daily', async (_req, res) => {
  const [rows] = await pool.query('SELECT * FROM daily_summary ORDER BY day DESC LIMIT 30');
  res.json(rows);
});
module.exports = router;
