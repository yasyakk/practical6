const db = require('../database');
const User = {
  findByEmail(email, cb) {
    db.get("SELECT * FROM users WHERE email = ?", [email], cb);
  },
  findById(id, cb) {
    db.get("SELECT * FROM users WHERE id = ?", [id], cb);
  },
  create(user, cb) {
    db.run(
      "INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)",
      [user.email, user.password, user.name, user.role],
      cb
    );
  }
};
module.exports = User;