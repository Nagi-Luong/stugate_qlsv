// File: src/routes/managerRoute.js
const express = require('express');
const router = express.Router();
const managerController = require('../controllers/managerController');
const { checkSession, checkRole } = require('../middleware/authMiddleware');

// Route xem thống kê GPA ( /ql/thongke/gpa )
router.get('/ql/thongkegpa', checkSession, checkRole('admin'), managerController.showGPAStatistics);

module.exports = router;