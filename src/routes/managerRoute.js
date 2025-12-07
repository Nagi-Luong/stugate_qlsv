// File: src/routes/managerRoute.js
const express = require('express');
const router = express.Router();
const managerController = require('../controllers/managerController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// Route xem thống kê GPA ( /ql/thongke/gpa )
router.get('/ql/thongkegpa', checkSession, checkRole('admin'), managerController.showGPAStatistics);

// ... (imports cũ)

/// Route xem thống kê GPA (Đã có /ql)
router.get('/ql/thongkegpa', checkSession, checkRole('admin'), managerController.showGPAStatistics);

// TRANG QUẢN LÝ LỚP - THÊM TIỀN TỐ '/ql'
router.get('/ql/quanly-lop', checkSession, checkRole('admin'), managerController.showClassManagement);

// CÁC HÀNH ĐỘNG POST - THÊM TIỀN TỐ '/ql'
router.post('/ql/them-lop', checkSession, checkRole('admin'), managerController.handleAddClass);
router.post('/ql/xoa-lop/:maLop', checkSession, checkRole('admin'), managerController.handleDeleteClass);
router.post('/ql/gan-gv', checkSession, checkRole('admin'), managerController.handleAssignTeacher);
router.post('/ql/them-sv', checkSession, checkRole('admin'), managerController.handleAddStudentToClass);

module.exports = router;