require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const helmet = require('helmet');
const cors = require('cors');
require('./database');
require('./config/passport');
const app = express();
app.use(helmet());
app.use(cors({ credentials: true, origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'supersecret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true
  }
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(express.static('public'));
app.use('/auth', require('./routes/auth'));
app.use('/api', require('./routes/api'));
app.listen(3000, () => console.log('Server on 3000'));