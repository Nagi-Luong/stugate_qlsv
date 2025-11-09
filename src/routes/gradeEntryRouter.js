// File: src/routes/gradeEntryRoute.js
const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeEntryController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// Tệp này sẽ được tải với tiền tố /gv trong server.js

// 1. Trang chọn lớp
router.get('/gv/nhapdiem', checkSession, checkRole('teacher'), gradeController.showClassListPage);

// 2. Trang form nhập điểm
router.get('/gv/nhapdiem/:maLop', checkSession, checkRole('teacher'), gradeController.showGradeFormPage);

// 3. Xử lý lưu điểm
router.post('/gv/nhapdiem/:maLop', checkSession, checkRole('teacher'), gradeController.handleGradeSubmit);

module.exports = router;