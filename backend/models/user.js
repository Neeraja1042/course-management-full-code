const dbModule = require('../config/database');
const bcrypt = require('bcryptjs');

const User = {
  create: function(userData) {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      const { name, email, password } = userData;
      
      // Hash the password
      const hashedPassword = bcrypt.hashSync(password, 10);

      db.run(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword],
        function(err) {
          if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
              reject(new Error('Email already exists'));
            } else {
              reject(err);
            }
            return;
          }
          resolve({ id: this.lastID, name, email });
        }
      );
    });
  },

  findByEmail(email) {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  },

  findById: (id) => {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      const query = 'SELECT id, name, email, created_at FROM users WHERE id = ?';
      db.get(query, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
};

module.exports = User;

