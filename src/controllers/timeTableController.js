// const timetableModel = require('../models/SVModel');

// const getTimetable = async (req, res) => {
//   try {
//     const user = req.session.user;
//     if (!user) return res.redirect('/');

//     // Lấy dữ liệu từ Model
//     const timetableData = await timetableModel.getTimetable(user.maSV);

    


//     // Gom nhóm dữ liệu theo thứ
//     const groupedData = {};
//     for (const item of timetableData) {
//       if (!groupedData[item.thuTrongTuan]) groupedData[item.thuTrongTuan] = [];
//       groupedData[item.thuTrongTuan].push(item);
//     }

//     res.render('timetable', { user, groupedData });
//   } catch (error) {
//     console.error('Lỗi khi lấy thời khóa biểu:', error);
//     res.status(500).send('Lỗi server');
//   }
// };


// module.exports = { getTimetable };


const timetableModel = require('../models/SVModel');

const getTimetable = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user) return res.redirect('/');

    // Use user.id instead of user.maSV (session stores it as id)
    const timetableData = await timetableModel.getTimetable(user.id);

    const groupedData = {};

    for (const item of timetableData) {
      const thu = item.thuTrongTuan;

      // Xác định buổi học theo tiết
      // Parse tietHoc: could be "1-3", "4-6", "7-9", etc.
      let start = 1;
      if (item.tietHoc) {
        const match = item.tietHoc.toString().match(/(\d+)/);
        if (match) {
          start = parseInt(match[1]);
        }
      }
      
      let buoi = '';
      if (start >= 1 && start <= 6) buoi = 'sang';
      else if (start >= 7 && start <= 11) buoi = 'chieu';
      else buoi = 'toi';

      if (!groupedData[thu]) {
        groupedData[thu] = { sang: [], chieu: [], toi: [] };
      }

      // Format the class information
      const classInfo = `${item.tenMH || 'N/A'}<br>` +
        `<small>Lớp: ${item.tenLop || 'N/A'}</small><br>` +
        `<small>Phòng: ${item.phongHoc || 'N/A'}</small><br>` +
        `<small>GV: ${item.giangVien || 'N/A'}</small><br>` +
        `<small>Tiết: ${item.tietHoc || 'N/A'}</small>`;

      groupedData[thu][buoi].push(classInfo);
    }

    // Ensure all days of the week (2-8) are initialized, even if empty
    const daysOfWeek = [2, 3, 4, 5, 6, 7, 8]; // 2=Monday, 8=Sunday
    for (const day of daysOfWeek) {
      if (!groupedData[day]) {
        groupedData[day] = { sang: [], chieu: [], toi: [] };
      }
    }

    // Calculate dates for the current week
    // Monday = thu 2, Sunday = thu 8
    const today = new Date();
    const currentDay = today.getDay(); // 0=Sunday, 1=Monday, ..., 6=Saturday
    
    // Calculate Monday of current week
    // If today is Sunday (0), go back 6 days; otherwise go back (currentDay - 1) days
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);
    monday.setHours(0, 0, 0, 0);
    
    // Create date mapping: thu 2 (Monday) -> date, thu 3 (Tuesday) -> date + 1, etc.
    const weekDates = {};
    for (let i = 2; i <= 8; i++) {
      const date = new Date(monday);
      if (i === 8) {
        // Sunday (thu 8) is 6 days after Monday
        date.setDate(monday.getDate() + 6);
      } else {
        // Tuesday (thu 3) = Monday + 1, Wednesday (thu 4) = Monday + 2, etc.
        date.setDate(monday.getDate() + (i - 2));
      }
      
      // Format: DD/MM/YYYY
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      weekDates[i] = `${day}/${month}/${year}`;
    }

    res.render('timetable', { user, groupedData, weekDates });
  } catch (error) {
    console.error('Lỗi khi lấy thời khóa biểu:', error);
    res.status(500).send('Lỗi server');
  }
};

module.exports = { getTimetable };
