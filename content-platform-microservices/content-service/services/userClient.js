const axios = require('axios');

const USER_SERVICE_URL = 'http://localhost:3002';

class UserClient {
  async verifyUser(userId) {
    try {
      // Для простоти перевіряємо, чи існує користувач
      const response = await axios.get(`${USER_SERVICE_URL}/api/users`);
      const users = response.data;
      return users.some(user => user.id === userId);
    } catch (error) {
      console.error('Помилка зв\'язку з User Service:', error.message);
      throw new Error('User Service недоступний');
    }
  }
}

module.exports = new UserClient();