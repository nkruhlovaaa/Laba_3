const User = require('../models/User');

class UserService {
  async register(username, email, password) {
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      throw new Error('Користувач з таким email вже існує');
    }
    return await User.create(username, email, password);
  }

  async login(email) {
    const user = await User.findByEmail(email);
    if (!user) {
      throw new Error('Користувача не знайдено');
    }
    return user;
  }

  async getAllUsers() {
    return await User.getAll();
  }
}

module.exports = new UserService();