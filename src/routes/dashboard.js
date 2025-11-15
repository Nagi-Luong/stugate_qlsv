// src/routes/dashboard.js
const express = require('express');
const router = express.Router();
const {
  getDashboardSinhVien,
  getDashboardGiangVien,
  getDashboardQuanLy,
} = require('../controllers/homeController');

// Dashboard routes
router.get('/sv/trangchu', getDashboardSinhVien);
router.get('/gv/trangchu', getDashboardGiangVien);
router.get('/ql/trangchu', getDashboardQuanLy);



module.exports = router;
