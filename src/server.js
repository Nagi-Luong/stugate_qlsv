//D:\HocTap\Stugate\Stugate\src\server.js
const path = require('path');
const dotenvResult = require('dotenv').config({ path: path.join(__dirname,'..' ,'.env') });

//require('dotenv').config();
const express = require('express');
//const path = require('path');
const app = express();
const port = process.env.PORT || 8888;
const hostname = process.env.HOST_NAME || 'localhost';
const configViewEngine = require('./config/viewEngine');
const loginRouter = require('./routes/login');
const dashboardRoutes = require('./routes/dashboard');
const session = require('express-session');
const authRoutes = require('./routes/logout');
const timeTableRouter = require('./routes/timeTableRoute')
const searchPointRouter = require('./routes/searchPoint');
const documentRouter = require('./routes/documentRoute');
const notificationSVRouter = require('./routes/notificationSVRoute');
const notificationRouter = require('./routes/notificationRoute');
const gradeEntryRouter = require('./routes/gradeEntryRouter');
const classListRoute = require('./routes/classListRoute')
const sv_inforRoute = require('./routes/sv_inforRouter')
const statisticalReport = require('./routes/statisticalReport')
const gv_thongkeRoute = require('./routes/gv_thongkeRoute');
const lecturerRouter = require('./routes/lecturerRoute');
const managerRouter = require('./routes/managerRoute');
// Middleware parse body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình template engine
configViewEngine(app);

// Routes


app.use(session({
  secret: 'secret_key_example',  
  resave: false,
  saveUninitialized: false,
}));
app.use(express.static('public'));

app.use('/', loginRouter);
app.use('/', dashboardRoutes);
app.use('/', authRoutes);
app.use('/',timeTableRouter)
app.use('/', searchPointRouter); 
app.use('/', documentRouter);
app.use('/', notificationSVRouter);
app.use('/', notificationRouter);
app.use('/', gradeEntryRouter);
app.use('/',classListRoute)
app.use('/',sv_inforRoute)
app.use('/',statisticalReport)
app.use('/', gv_thongkeRoute);
app.use('/', lecturerRouter);
app.use('/', managerRouter);
app.listen(port, hostname, () => {
  console.log(`Example app listening on http://${hostname}:${port}`);
});

