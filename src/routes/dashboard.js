// src/routes/dashboard.js
const express = require('express');
const router = express.Router();
const {
  getDashboardSinhVien,
  getDashboardGiangVien,
  getDashboardQuanLy,
} = require('../controllers/homeController');
const { getTimetable } = require('../controllers/TimeTableController');
const { getStudentInfo, viewPassword, updateStudentInfo } = require('../controllers/svInfoController');

// Dashboard routes
router.get('/sv/trangchu', getDashboardSinhVien);
router.get('/gv/trangchu', getDashboardGiangVien);
router.get('/ql/trangchu', getDashboardQuanLy);





module.exports = router;
