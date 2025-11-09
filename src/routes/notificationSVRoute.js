
// File: src/routes/notificationSVRoute.js
const express = require('express');
const router = express.Router();
const notificationSVController = require('../controllers/notificationSVController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// Tệp này sẽ được tải với tiền tố /sv trong server.js

// 1. Trang xem thông báo ( /sv/thongbao )
router.get('/sv/thongbao', checkSession, checkRole('student'), notificationSVController.showNotificationPage);

module.exports = router;
