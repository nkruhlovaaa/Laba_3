const contentService = require('../services/contentService');

const getAllContents = async (req, res, next) => {
  try {
    const { status, search, page, size } = req.query;
    const result = await contentService.getAll({
      status,
      search,
      page: page ? parseInt(page) : undefined,
      size: size ? parseInt(size) : undefined
    });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const getContentById = async (req, res, next) => {
  try {
    const content = await contentService.getById(req.params.id);
    if (content) {
      res.status(200).json(content);
    } else {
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
    const { title, text, authorId, categoryId, status } = req.body;
    if (!title || title.trim() === "" || !text || text.trim() === "") {
      const error = new Error("Заголовок і текст обов'язкові");
      error.status = 400;
      return next(error);
    }
    const newContent = await contentService.create({ 
      title, 
      text, 
      authorId, 
      categoryId,
      status 
    });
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

// === Нові методи ===
const patchContent = async (req, res, next) => {
  try {
    const updatedContent = await contentService.update(req.params.id, req.body);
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

const searchContents = async (req, res, next) => {
  try {
    const { q, status } = req.query;
    const result = await contentService.getAll({ 
      search: q, 
      status 
    });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const getAllTags = async (req, res, next) => {
  try {
    const tags = await contentService.getAllTags();
    res.status(200).json(tags);
  } catch (err) {
    next(err);
  }
};

const deleteContent = async (req, res, next) => {
  try {
    const isDeleted = await contentService.remove(req.params.id);
    if (isDeleted) {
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
  patchContent,
  deleteContent,
  searchContents,
  getAllTags
};