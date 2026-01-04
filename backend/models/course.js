const dbModule = require('../config/database');

const Course = {
  create: function(courseData) {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      const { course_name, description, instructor } = courseData;

      db.run(
        'INSERT INTO courses (course_name, description, instructor) VALUES (?, ?, ?)',
        [course_name, description, instructor],
        function(err) {
          if (err) {
            reject(err);
            return;
          }
          resolve({ 
            id: this.lastID, 
            course_name, 
            description, 
            instructor 
          });
        }
      );
    });
  },

  findAll: () => {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      db.all('SELECT * FROM courses ORDER BY created_at DESC', [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows || []);
        }
      });
    });
  },

  findById(id) {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      db.get('SELECT * FROM courses WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  update: function(id, courseData) {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      const { course_name, description, instructor } = courseData;

      const query = 'UPDATE courses SET course_name = ?, description = ?, instructor = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?';
      db.run(query, [course_name, description, instructor, id], function(err) {
        if (err) {
          reject(err);
          return;
        }
        
        if (this.changes === 0) {
          reject(new Error('Course not found'));
        } else {
          resolve({ id, course_name, description, instructor });
        }
      });
    });
  },

  delete(id) {
    return new Promise((resolve, reject) => {
      const db = dbModule.getDatabase();
      db.run('DELETE FROM courses WHERE id = ?', [id], function(err) {
        if (err) {
          reject(err);
          return;
        }
        // Check if course was actually deleted
        if (this.changes === 0) {
          reject(new Error('Course not found'));
        } else {
          resolve({ id });
        }
      });
    });
  }
};

module.exports = Course;

