
// File: src/middleware/authMiddleware.js

// Middleware kiểm tra xem người dùng đã đăng nhập chưa
const checkSession = (req, res, next) => {
    if (!req.session.user) {
        // Nếu chưa đăng nhập, đá về trang login
        return res.redirect('/');
    }
    // Nếu đã đăng nhập, cho phép đi tiếp
    next();
};

// Middleware kiểm tra và gán vai trò
const checkRole = (role) => {
    return (req, res, next) => {
        // Phải chạy checkSession trước
        if (req.session.user.userType !== role) {
            // Nếu sai vai trò, báo lỗi
            return res.status(403).send('Bạn không có quyền truy cập trang này.');
        }
        // Nếu đúng vai trò, cho phép đi tiếp
        next();
    };
};

module.exports = { checkSession, checkRole };
