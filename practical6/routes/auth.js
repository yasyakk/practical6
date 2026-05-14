const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const passport = require('passport');
const db = require('../database');
router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  const hash = await bcrypt.hash(password, 10);
  db.run(
    'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
    [email, hash, name, 'consumer'],
    (err) => {
      if (err) return res.status(400).json({ error: 'User exists' });
      res.json({ message: 'Registered' });
    }
  );
});
router.post('/login',
  passport.authenticate('local'),
  (req, res) => {
    res.json({
      message: 'Logged in',
      user: req.user
    });
  }
);
router.post('/logout', (req, res) => {
  req.logout(() => {
    res.json({ message: 'Logged out' });
  });
});
router.get('/status', (req, res) => {
  res.json({
    auth: req.isAuthenticated(),
    user: req.user || null
  });
});
module.exports = router;