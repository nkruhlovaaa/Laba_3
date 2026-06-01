const userService = require('../services/userService');

class UserController {
  async register(req, res) {
    try {
      const { username, email, password } = req.body;
      const user = await userService.register(username, email, password);
      res.status(201).json({ message: 'Користувач успішно зареєстрований', user });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async login(req, res) {
    try {
      const { email } = req.body;
      const user = await userService.login(email);
      res.json({ message: 'Успішний вхід', user });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new UserController();