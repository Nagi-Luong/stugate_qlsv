// File: src/routes/gv_thongkeRoute.js
const express = require('express');
const router = express.Router();
const thongKeController = require('../controllers/gv_thongkeController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// 1. Route trang danh sách lớp (SỬA LỖI Cannot GET /gv/thongke)
router.get('/gv/thongke', checkSession, checkRole('teacher'), thongKeController.showStatisticsPage);

// 2. Route trang chi tiết (Code cũ)
router.get('/gv/thongke/:maLop', checkSession, checkRole('teacher'), thongKeController.showClassStatistics);

module.exports = router;