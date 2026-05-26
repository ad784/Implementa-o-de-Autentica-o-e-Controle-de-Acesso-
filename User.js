const db = require('../config/database');

const User = {

  async findByEmail(email) {

    return db.get('SELECT * FROM users WHERE email = ?', [email]);
  },

  async verifyPassword(plainPassword, storedPassword) {
  


    return plainPassword === storedPassword;
  },


  async hashPassword(plainPassword) {

    return plainPassword; 
  }

};

module.exports = User;
