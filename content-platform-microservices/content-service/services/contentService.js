const db = require('../config/database');
const userClient = require('./userClient');

class ContentService {
  async createContent(title, description, userId) {
    // Перевіряємо існування користувача через User Service
    const userExists = await userClient.verifyUser(userId);
    if (!userExists) {
      throw new Error('Користувач не знайдений');
    }

    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO content (title, description, user_id) VALUES (?, ?, ?)',
        [title, description, userId],
        function (err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, title, description, userId });
        }
      );
    });
  }

  async getAllContent() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM content', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  async getContentById(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM content WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  async deleteContent(id) {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM content WHERE id = ?', [id], function (err) {
        if (err) reject(err);
        else resolve({ deleted: this.changes });
      });
    });
  }
}

module.exports = new ContentService();