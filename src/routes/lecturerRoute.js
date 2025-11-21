// File: src/routes/lecturerRoute.js
const express = require('express');
const router = express.Router();
const lecturerController = require('../controllers/lecturerController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// Tệp này sẽ được tải với tiền tố /gv trong server.js

// 1. Trang chọn lớp ( /gv/lophoc )
router.get('/gv/lophoc', checkSession, checkRole('teacher'), lecturerController.showClassListPage);

// 2. Trang xem chi tiết lớp ( /gv/lophoc/CLASS01 )
router.get('/gv/lophoc/:maLop', checkSession, checkRole('teacher'), lecturerController.showClassDetailPage);

module.exports = router;