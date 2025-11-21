// File: src/controllers/gv_thongkeController.js
const lopHocModel = require('../models/LopHocModel');
const svModel = require('../models/SVModel');

const showStatisticsPage = async (req, res) => {
    const user = req.session.user;
    try {
        // 1. Lấy danh sách lớp của giảng viên
        const classes = await lopHocModel.getClassesByTeacher(user.id);

        // 2. Render ra file view danh sách lớp 
        // (File HTML bạn đã tạo ở bước trước, tôi giả sử tên là 'gv_thongke.ejs')
        res.render('gv_thongke', {
            giangVien: user,
            lopHoc: classes
        });

    } catch (err) {
        console.error("Lỗi hiển thị trang thống kê:", err);
        res.status(500).send("Lỗi Server");
    }
};

const showClassStatistics = async (req, res) => {
    const user = req.session.user;
    const { maLop } = req.params;

    try {
        // 1. Lấy thông tin lớp học để hiện tên lớp
        const lopHoc = await lopHocModel.findByID(maLop);

        // 2. Lấy danh sách sinh viên kèm điểm
        const students = await svModel.getStudentsInClass(maLop);

        // 3. KHỞI TẠO CÁC BIẾN THỐNG KÊ
        let totalScore = 0;
        let maxScore = -1;
        let minScore = 11; // Điểm tối đa là 10, nên khởi tạo 11 để so sánh
        let count = 0; // Đếm số sinh viên ĐÃ có điểm

        // Mảng dữ liệu cho biểu đồ [Yếu, TB, TB-Khá, Khá, Giỏi]
        // Index: 0: <4, 1: 4-5.4, 2: 5.5-6.9, 3: 7-8.4, 4: >=8.5
        let chartData = [0, 0, 0, 0, 0];

        // 4. VÒNG LẶP TÍNH TOÁN
        students.forEach(sv => {
            // Chỉ tính những bạn đã có điểm tổng kết (khác null)
            if (sv.diemTongKet !== null && sv.diemTongKet !== undefined) {
                const diem = parseFloat(sv.diemTongKet);

                // Cộng tổng để tính trung bình
                totalScore += diem;

                // Tìm Max/Min
                if (diem > maxScore) maxScore = diem;
                if (diem < minScore) minScore = diem;

                count++; // Tăng số lượng sinh viên đã có điểm

                // Phân loại vào mảng chartData
                if (diem < 4.0) chartData[0]++;       // Yếu
                else if (diem < 5.5) chartData[1]++;  // Trung bình
                else if (diem < 7.0) chartData[2]++;  // TB Khá
                else if (diem < 8.5) chartData[3]++;  // Khá
                else chartData[4]++;                  // Giỏi
            }
        });


        const avgScore = count > 0 ? (totalScore / count).toFixed(2) : "Chưa có dữ liệu";
        if (maxScore === -1) maxScore = "Chưa có dữ liệu";
        if (minScore === 11) minScore = "Chưa có dữ liệu";


        res.render('gv_thongke_chitiet', {
            giangVien: user,
            lopHoc: lopHoc,
            stats: {
                avg: avgScore,
                max: maxScore,
                min: minScore,
                count: count
            },
            chartData: chartData
        });

    } catch (err) {
        console.error("Lỗi thống kê:", err);
        res.status(500).send("Lỗi Server");
    }
};

module.exports = {
    showStatisticsPage,
    showClassStatistics
};