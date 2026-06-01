const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Content:
 *       type: object
 *       required:
 *         - title
 *         - text
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *         title:
 *           type: string
 *           example: "Оновлена стаття для ЛР-3"
 *         text:
 *           type: string
 *           example: "Демонстрація роботи API"
 *         status:
 *           type: string
 *           enum: [DRAFT, MODERATION, PUBLISHED]
 *           default: DRAFT
 *         authorId:
 *           type: integer
 *           example: 1
 *         categoryId:
 *           type: integer
 *           example: 1
 *         createdAt:
 *           type: string
 *           format: date-time
 *           readOnly: true
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           readOnly: true
 */

// ========================
// Основні ендпоінти
// ========================
/**
 * @swagger
 * /api/contents:
 *   get:
 *     summary: Отримати всі статті (з фільтрацією та пагінацією)
 *     tags: [Contents]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [DRAFT, MODERATION, PUBLISHED]
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 0
 *       - in: query
 *         name: size
 *         schema:
 *           type: integer
 *           default: 5
 *     responses:
 *       200:
 *         description: Список статей
 *   post:
 *     summary: Створити нову статтю
 *     tags: [Contents]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Content'
 *     responses:
 *       201:
 *         description: Статтю успішно створено
 */

// ========================
// Ендпоінти за ID
// ========================
/**
 * @swagger
 * /api/contents/{id}:
 *   get:
 *     summary: Отримати статтю за ID
 *     tags: [Contents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Статтю знайдено
 *       404:
 *         description: Статтю не знайдено
 *   put:
 *     summary: Повне оновлення статті (PUT)
 *     tags: [Contents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Content'
 *     responses:
 *       200:
 *         description: Статтю оновлено
 *   patch:
 *     summary: Часткове оновлення статті (PATCH)
 *     tags: [Contents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Оновлений заголовок"
 *               text:
 *                 type: string
 *                 example: "Оновлений текст статті"
 *               status:
 *                 type: string
 *                 enum: [DRAFT, MODERATION, PUBLISHED]
 *                 example: "PUBLISHED"
 *     responses:
 *       200:
 *         description: Статтю частково оновлено
 *       404:
 *         description: Статтю не знайдено
 *   delete:
 *     summary: Видалити статтю
 *     tags: [Contents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Статтю видалено
 *       404:
 *         description: Статтю не знайдено
 */

// ========================
// Додаткові ендпоінти
// ========================
/**
 * @swagger
 * /api/contents/search:
 *   get:
 *     summary: Пошук статей
 *     tags: [Contents]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [DRAFT, MODERATION, PUBLISHED]
 *     responses:
 *       200:
 *         description: Результати пошуку
 */

/**
 * @swagger
 * /api/tags:
 *   get:
 *     summary: Отримати всі теги
 *     tags: [Contents]
 *     responses:
 *       200:
 *         description: Список усіх тегів
 */

// ========================
// РОУТИ (ВАЖЛИВИЙ ПОРЯДОК!)
// ========================
router.get('/', contentController.getAllContents);
router.post('/', contentController.createContent);

// Статичні роути (перед :id)
router.get('/search', contentController.searchContents);
router.get('/tags', contentController.getAllTags);

// Динамічні роути (в кінці!)
router.get('/:id', contentController.getContentById);
router.put('/:id', contentController.updateContent);
router.patch('/:id', contentController.patchContent);
router.delete('/:id', contentController.deleteContent);

module.exports = router;