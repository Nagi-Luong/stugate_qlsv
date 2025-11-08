const express = require('express');
const router = express.Router();
const classListController = require('../controllers/classListController');

router.get('/sv/danhsachlophoc', classListController.getDanhSachLopHoc);

module.exports = router;
