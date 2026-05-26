const db = require('../config/database');
const bcrypt = require('bcrypt');

const User = {

  async findByEmail(email) {
    return db.get('SELECT * FROM users WHERE email = ?', [email]);
  },

  async verifyPassword(plainPassword, storedPassword) {
    return bcrypt.compare(plainPassword, storedPassword);
  },

  async hashPassword(plainPassword) {
    const saltRounds = 10;
    return bcrypt.hash(plainPassword, saltRounds);
  },

  async create(user) {
    const hashed = await this.hashPassword(user.password);
    const result = await db.run(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [user.name, user.email, hashed]
    );
    return result;
  }

};

module.exports = User;
