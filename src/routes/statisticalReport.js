const express = require("express");
const router = express.Router();
const reportController = require("../controllers/statisticalReportController");

// GET trang báo cáo thống kê
router.get("/ql/statisticalReport", reportController.getStatisticalReport);

module.exports = router;
