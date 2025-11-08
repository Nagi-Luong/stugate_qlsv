const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');
const { getTimetable } = require('../controllers/timetableController');
const { getStudentInfo, viewPassword, updateStudentInfo } = require('../controllers/svInfoController');
// Trang chủ
router.get('/', pageController.home);

// Các trang khác
router.get('/thongbao', pageController.thongbao);
router.get('/sv/info', getStudentInfo);
router.get('/sv/tkb', getTimetable);
router.get('/diem', pageController.diem);
router.get('/danhsachlop', pageController.danhsachlop);
router.get('/hoctructuyen', pageController.hoctructuyen);
module.exports = router;
