const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/login', authController.showLogin);

router.post('/login', authController.processLogin);

router.post('/logout', authController.logout);

router.get('/logout', authController.logout);

module.exports = router;
