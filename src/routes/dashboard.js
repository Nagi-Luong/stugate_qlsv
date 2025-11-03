// src/routes/dashboard.js
const express = require('express');
const router = express.Router();
const {
  getDashboardSinhVien,
  getDashboardGiangVien,
  getDashboardQuanLy,
} = require('../controllers/homeController');
const { getTimetable } = require('../controllers/timetableController');
const { getStudentInfo, viewPassword, updateStudentInfo } = require('../controllers/svInfoController');

// Dashboard routes
router.get('/sv/trangchu', getDashboardSinhVien);
router.get('/gv/trangchu', getDashboardGiangVien);
router.get('/ql/trangchu', getDashboardQuanLy);

// Timetable route
router.get('/sv/tkb', getTimetable);

// Student info routes
router.get('/sv/info', getStudentInfo);
router.post('/api/sv/view-password', viewPassword);
router.post('/api/sv/update-info', updateStudentInfo);

module.exports = router;
