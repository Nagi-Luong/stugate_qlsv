
// File: src/routes/documentRoute.js
const express = require('express');
const router = express.Router();
const docController = require('../controllers/documentController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// Tệp này sẽ được tải với tiền tố /sv trong server.js

// 1. Trang chọn lớp ( /sv/hoctructuyen )
router.get('/sv/hoctructuyen', checkSession, checkRole('student'), docController.showClassListPage);

// 2. Trang xem tài liệu chi tiết ( /sv/hoctructuyen/CLASS01 )
router.get('/sv/hoctructuyen/:maLop', checkSession, checkRole('student'), docController.showDocumentPage);

module.exports = router;
