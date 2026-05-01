const contentService = require('../services/contentService');

const getAllContents = async (req, res, next) => {
  try {
    // Отримуємо параметри фільтрації та пагінації з URL (ЛР-3)
    // Приклад: /api/contents?status=PUBLISHED&page=0&size=5
    const { status, page, size } = req.query;

    const result = await contentService.getAll({ 
      status, 
      page: page ? parseInt(page) : undefined, 
      size: size ? parseInt(size) : undefined 
    });

    res.status(200).json(result);
  } catch (err) {
    // Передаємо помилку в глобальний errorHandler
    next(err);
  }
};

const getContentById = async (req, res, next) => {
  try {
    const content = await contentService.getById(req.params.id);
    if (content) {
      res.status(200).json(content);
    } else {
      // Створюємо помилку для глобального обробника
      const error = new Error("Контент не знайдено");
      error.status = 404;
      next(error);
    }
  } catch (err) {
    next(err);
  }
};

const createContent = async (req, res, next) => {
  try {
    const { title, text, authorId, categoryId } = req.body;

    if (!title || title.trim() === "" || !text || text.trim() === "") {
      const error = new Error("Заголовок і текст обов'язкові");
      error.status = 400;
      return next(error);
    }

    const newContent = await contentService.create({ title, text, authorId, categoryId });
    res.status(201).json(newContent);
  } catch (err) {
    next(err);
  }
};

const updateContent = async (req, res, next) => {
  try {
    const { title, text, status, categoryId } = req.body;
    
    const updatedContent = await contentService.update(req.params.id, { 
      title, 
      text, 
      status, 
      categoryId 
    });
    
    if (updatedContent) {
      res.status(200).json(updatedContent); 
    } else {
      const error = new Error("Контент не знайдено");
      error.status = 404;
      next(error);
    }
  } catch (err) {
    next(err);
  }
};

const deleteContent = async (req, res, next) => {
  try {
    const isDeleted = await contentService.remove(req.params.id);
    
    if (isDeleted) {
      // 204 No Content для успішного видалення [cite: 89]
      res.status(204).send(); 
    } else {
      const error = new Error("Контент не знайдено");
      error.status = 404;
      next(error);
    }
  } catch (err) {
    next(err);
  }
};

module.exports = { 
  getAllContents, 
  getContentById, 
  createContent, 
  updateContent, 
  deleteContent 
};