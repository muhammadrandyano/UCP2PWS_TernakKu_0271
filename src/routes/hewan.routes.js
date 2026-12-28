const express = require('express');
const router = express.Router();

const hewanController = require('../controllers/hewan.controller');
const authenticateToken = require('../middlewares/auth.middleware');

// Semua endpoint hewan wajib menggunakan JWT
router.use(authenticateToken);

// CREATE
router.post('/', hewanController.createHewan);

// READ ALL
router.get('/', hewanController.getAllHewan);

// READ DETAIL
router.get('/:id', hewanController.getHewanById);

// UPDATE
router.put('/:id', hewanController.updateHewan);

// DELETE
router.delete('/:id', hewanController.deleteHewan);

module.exports = router;