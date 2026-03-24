//Import Node packages
const express = require("express");
const app = express();
const port = 50;
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

//Import models
const Course = require("./models/course.js");
const Dept = require("./models/dept.js");
const Faculty = require("./models/faculty.js");
const Hostel = require("./models/hostel.js");
const Image = require("./models/image.js");
const ITDept = require("./models/itdept.js");
const Library = require("./models/library.js");
const MedCenter = require("./models/medical center.js");
const MedCenterDept = require("./models/medicalcenterdept.js");
const Review = require("./models/review.js");
const School = require("./models/school.js");
const StaffQuater = require("./models/staff quater.js");
const Staff = require("./models/staff.js");
const Student = require("./models/student.js");
const WorksServiceDept = require("./models/worksservicedept.js");
const WorksService = require("./models/worksservice.js");
const User = require("./models/user.js");
const Shelve = require("./models/shelve.js");
const Book = require("./models/book.js");

//Import Resources
//const faculties = require("./resources/faculties.js");
//const shelves = require("./resources/shelves.js");

//Set EJS as the view engine for this Express application
app.set('view engine', 'ejs');

//Configure this Express application to serve static files from the "static files" directory
app.use(express.static('static files'));

//Parse application/x-www-form-urlencoded. We can use urlencoded() function defined in bodyParser object or that of express object
//to parse (access) the body of a request after we MUST have installed body-parser node package.  
app.use(bodyParser.urlencoded({extended: true}));


//Connect Mongoose to MongoDB database
mongoose.connect('mongodb://127.0.0.1:27017/university').then(
    ()=> { console.log("Successfully connected to Mongodb!!!") },
    (error)=> { console.log("Connection to Mongodb failed as a result of " + error) }
);

async function seedDatabase()  {
    await Book.deleteMany({});
    await Course.deleteMany({});
    await Dept.deleteMany({});
    await Faculty.deleteMany({});
    await Hostel.deleteMany({});
    await Image.deleteMany({});
    await ITDept.deleteMany({});
    await Library.deleteMany({});
    await MedCenter.deleteMany({});
    await MedCenterDept.deleteMany({});
    await Review.deleteMany({});
    await School.deleteMany({});
    await Shelve.deleteMany({});
    await StaffQuater.deleteMany({});
    await Staff.deleteMany({});
    await Student.deleteMany({});
    await User.deleteMany({});
    await WorksService.deleteMany({});
    await WorksServiceDept.deleteMany({});
    console.log("Database successfully emptied")
};

seedDatabase();

//Listen for connection event
app.listen(port, ()=> {
    console.log("Listening on port " + port);
});