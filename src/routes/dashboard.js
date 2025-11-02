// src/routes/dashboard.js
const express = require('express');
const router = express.Router();
const {
  getDashboardSinhVien,
  getDashboardGiangVien,
  getDashboardQuanLy,
} = require('../controllers/homeController');
const { getTimetable } = require('../controllers/timetableController');

// Dashboard routes
router.get('/sv/trangchu', getDashboardSinhVien);
router.get('/gv/trangchu', getDashboardGiangVien);
router.get('/ql/trangchu', getDashboardQuanLy);

// Timetable route
router.get('/sv/tkb', getTimetable);

module.exports = router;
