const express = require('express');
const router = express.Router();

// Importa o controller
const controller = require('../controllers/alunosController');

router.get('/', controller.getAll);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
