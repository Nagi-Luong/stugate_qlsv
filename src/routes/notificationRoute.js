// File: src/routes/notificationRoute.js
const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// Tệp này sẽ được tải với tiền tố /gv trong server.js

// 1. Trang chọn lớp
router.get('/gv/thongbao', checkSession, checkRole('teacher'), notificationController.showClassListPage);

// 2. Trang form soạn thông báo
router.get('/gv/thongbao/:maLop', checkSession, checkRole('teacher'), notificationController.showNotificationFormPage);

// 3. Xử lý gửi thông báo
router.post('/gv/thongbao/:maLop', checkSession, checkRole('teacher'), notificationController.handleNotificationSubmit);

module.exports = router;