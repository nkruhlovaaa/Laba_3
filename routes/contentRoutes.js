const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');

router.get('/', contentController.getAllContents);

router.get('/:id', contentController.getContentById);

router.post('/', contentController.createContent);


// Оновлення ресурсу (PUT) 
router.put('/:id', contentController.updateContent);

// Видалення ресурсу (DELETE) 
router.delete('/:id', contentController.deleteContent);

module.exports = router;