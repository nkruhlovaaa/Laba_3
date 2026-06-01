const contentService = require('../services/contentService');

class ContentController {
  
  async create(req, res) {
    try {
      const { title, description, userId } = req.body;
      
      if (!title || !userId) {
        return res.status(400).json({ error: 'title та userId є обов\'язковими' });
      }

      const content = await contentService.createContent(title, description, parseInt(userId));
      res.status(201).json({ 
        message: 'Контент успішно створено', 
        content 
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const contents = await contentService.getAllContent();
      res.json(contents);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const content = await contentService.getContentById(id);
      if (!content) return res.status(404).json({ error: 'Контент не знайдено' });
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const result = await contentService.deleteContent(id);
      res.json({ message: 'Контент видалено', result });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ContentController();