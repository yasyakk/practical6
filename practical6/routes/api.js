const express = require('express');
const router = express.Router();
const { isAuth, role } = require('../middleware/auth');
const db = require('../database');
router.post('/offers', isAuth, role('supplier'), (req, res) => {
  const { price, amount } = req.body;
  db.run(
    `CREATE TABLE IF NOT EXISTS offers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      price REAL,
      amount REAL
    )`
  );
  db.run(
    'INSERT INTO offers (userId, price, amount) VALUES (?, ?, ?)',
    [req.user.id, price, amount],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        message: 'Offer created',
        offerId: this.lastID
      });
    }
  );
});
router.post('/bids', isAuth, role('consumer'), (req, res) => {
  const { price, amount } = req.body;
  db.run(
    `CREATE TABLE IF NOT EXISTS bids (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      price REAL,
      amount REAL
    )`
  );
  db.run(
    'INSERT INTO bids (userId, price, amount) VALUES (?, ?, ?)',
    [req.user.id, price, amount],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        message: 'Bid created',
        bidId: this.lastID
      });
    }
  );
});
router.post('/deals', isAuth, role('broker'), (req, res) => {
  const { offerId, bidId } = req.body;
  db.run(
    `CREATE TABLE IF NOT EXISTS deals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      offerId INTEGER,
      bidId INTEGER,
      status TEXT
    )`
  );
  db.run(
    'INSERT INTO deals (offerId, bidId, status) VALUES (?, ?, ?)',
    [offerId, bidId, 'pending'],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        message: 'Deal created',
        dealId: this.lastID
      });
    }
  );
});
router.get('/market/prices', isAuth, (req, res) => {
  db.all('SELECT * FROM offers', [], (err, offers) => {
    if (err) return res.status(500).json({ error: err.message });
    db.all('SELECT * FROM bids', [], (err2, bids) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({
        offers,
        bids
      });
    });
  });
});
module.exports = router;