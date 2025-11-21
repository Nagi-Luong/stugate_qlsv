const QLModel = require("../models/QLModel");

const getStatisticalReport = async (req, res) => {
  try {
    const { hocKy, maMH } = req.query;

    // Lấy thông tin quản lý từ session
    const maQL = req.session.id;
    let quanLy = null;
    if (maQL) {
      quanLy = await QLModel.findByID(maQL);
    }
    if (!quanLy) quanLy = { hoTen: "Quản lý" };

    // Lấy dropdown
    const listHocKy = await QLModel.getAllHocKy();
    const listMonHoc = await QLModel.getAllMonHoc();

    // Lấy điểm nếu có học kỳ + môn học
    let scores = [];
    if (hocKy && maMH) {
      scores = await QLModel.getFinalScoresBySubjectAndSemester(maMH, hocKy);
    }
    const scoresData = scores.map(s => parseFloat(s.diemTongKet));
    // Render view
    res.render("statisticalReport", {
      quanLy,
      listHocKy,
      listMonHoc,
      scores,
      scoresData,
      selectedHocKy: hocKy,
      selectedMonHoc: maMH
    });

  } catch (err) {
    console.error("Lỗi getStatisticalReport:", err);
    res.status(500).send("Lỗi server");
  }
};

module.exports = { getStatisticalReport };
