const express = require('express');
const contentController = require('../controllers/contentController');

const router = express.Router();

// Основні маршрути
router.post('/', contentController.create);           // CREATE
router.get('/', contentController.getAll);            // READ ALL
router.get('/:id', contentController.getById);        // READ ONE
router.delete('/:id', contentController.delete);      // DELETE

module.exports = router;