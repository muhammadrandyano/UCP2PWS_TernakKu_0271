
const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');
const authenticateToken = require('../middlewares/auth.middleware');

// Endpoint profil user
router.get(
  '/profile',
  authenticateToken,
  userController.getProfile
);

module.exports = router;
