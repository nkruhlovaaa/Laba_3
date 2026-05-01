const Content = require('../models/Content'); 

// Отримання всіх записів із БД з фільтрацією та пагінацією (ЛР-3)
const getAll = async (params = {}) => {
  const { status, page, size } = params;

  // Налаштування фільтрації (Пункт 4 завдання)
  const where = {};
  if (status) {
    where.status = status; // Наприклад, фільтруємо за 'PUBLISHED' [cite: 385]
  }

  // Налаштування пагінації (Пункт 4 завдання)
  const limit = size ? size : 10;      // Скільки записів на сторінці [cite: 386]
  const offset = page ? page * limit : 0; // Скільки записів пропустити [cite: 386]

  // Повертаємо об'єкт із даними та загальною кількістю (для пагінації на фронтенді)
  return await Content.findAndCountAll({
    where,
    limit,
    offset,
    order: [['id', 'DESC']] // Просте сортування від нових до старих
  });
};

// Пошук за ID (ЛР-2, адаптовано під БД) [cite: 245]
const getById = async (id) => {
  return await Content.findByPk(id); // Пошук за первинним ключем у БД [cite: 389]
};

// Створення нового запису (ЛР-2, адаптовано під БД) [cite: 247]
const create = async (data) => {
  // Використовуємо метод моделі для збереження в БД замість push у масив [cite: 390]
  return await Content.create({
    title: data.title,
    text: data.text,
    authorId: data.authorId || 1,
    categoryId: data.categoryId || 1,
    status: 'DRAFT' // Початковий статус за замовчуванням [cite: 104]
  });
};

// Оновлення ресурсу (PUT) — Нове у ЛР-3 [cite: 379]
const update = async (id, data) => {
  const content = await Content.findByPk(id);
  if (content) {
    // Оновлюємо поля або залишаємо старі, якщо нові не передані [cite: 399]
    return await content.update({
      title: data.title || content.title,
      text: data.text || content.text,
      status: data.status || content.status,
      categoryId: data.categoryId || content.categoryId
    });
  }
  return null;
};

// Видалення ресурсу (DELETE) — Нове у ЛР-3 [cite: 380]
const remove = async (id) => {
  const content = await Content.findByPk(id);
  if (content) {
    await content.destroy(); // Видалення запису з БД [cite: 399]
    return true;
  }
  return false;
};

module.exports = { getAll, getById, create, update, remove };