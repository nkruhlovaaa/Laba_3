const Content = require('../models/Content');

// Отримання всіх записів з фільтрацією, пагінацією та пошуком
const getAll = async (params = {}) => {
  const { status, search, page, size } = params;

  const where = {};
  if (status) {
    where.status = status;
  }

  // Пошук по title або text
  if (search) {
    where[Content.Sequelize.Op.or] = [
      { title: { [Content.Sequelize.Op.like]: `%${search}%` } },
      { text: { [Content.Sequelize.Op.like]: `%${search}%` } }
    ];
  }

  const limit = size ? parseInt(size) : 10;
  const offset = page ? parseInt(page) * limit : 0;

  return await Content.findAndCountAll({
    where,
    limit,
    offset,
    order: [['id', 'DESC']]
  });
};

// Отримати одну статтю за ID
const getById = async (id) => {
  return await Content.findByPk(id);
};

// Створення нової статті
const create = async (data) => {
  return await Content.create({
    title: data.title,
    text: data.text,
    authorId: data.authorId || 1,
    categoryId: data.categoryId || 1,
    status: data.status || 'DRAFT'
  });
};

// Оновлення статті (використовується і для PUT, і для PATCH)
const update = async (id, data) => {
  const content = await Content.findByPk(id);
  if (content) {
    return await content.update({
      title: data.title !== undefined ? data.title : content.title,
      text: data.text !== undefined ? data.text : content.text,
      status: data.status !== undefined ? data.status : content.status,
      categoryId: data.categoryId !== undefined ? data.categoryId : content.categoryId
    });
  }
  return null;
};

// Видалення статті
const remove = async (id) => {
  const content = await Content.findByPk(id);
  if (content) {
    await content.destroy();
    return true;
  }
  return false;
};

// === Нові методи ===
const getAllTags = async () => {
  // Поки що повертаємо порожній масив, якщо немає поля tags
  // Якщо пізніше додаси поле tags — можна буде витягнути унікальні теги
  return [];
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  getAllTags
};