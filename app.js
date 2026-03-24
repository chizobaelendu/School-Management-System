//Import Node packages
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

//Define connection port
const port = 50;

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
const dept = require("./models/dept.js");
const WorksService = require("./models/worksservice.js");
const WorksServiceDept = require("./models/worksservicedept.js")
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


//Connect Mongoose to MongoDB database. Other error-handling alternatives include .catch() method and try-catch syntax
mongoose.connect('mongodb://127.0.0.1:27017/university').then(
    ()=> { console.log("Successfully connected to Mongodb!!!") },
    (error)=> { console.log("Failed to Connect to MongoDB", error) }
);

//School (homepage) views
app.get("/", async (req, res)=> {
    const school = await School.findOne({acronym: "MOUAU"}).
        populate("vc").
        populate("sugPresident").
        populate("faculties").
        populate("staffQuaters").
        populate("libraries").
        populate("hostels").
        populate("reviews").
        populate("medCenter").
        populate("itDept").
        populate("worksService").
        populate("images");
    //const reviews = await Review.find({});
    console.log(school);
    res.render("./school/show.ejs", { school: school });
});

app.get("/school/new", (req, res)=> {
    res.render("./school/new.ejs");
});

app.get("/school/edit", (req, res)=> {
    res.render("./school/edit.ejs");
});

//Faculty views
app.get("/faculties/:id", async (req, res)=> {
    const { id } = req.params;
    const faculty = await Faculty.findById(id);
    res.render("./faculty/show.ejs", { faculty });
});

app.get("/faculties", (req, res)=> {
    res.render("./faculty/index.ejs");
});

app.get("/faculty/new", (req, res)=> {
    res.render("./faculty/new.ejs");
});

app.get("/faculty/edit", (req, res)=> {
    res.render("./faculty/edit.ejs");
});

//Department views
app.get("/faculties/:fid/depts/:did", async (req, res)=> {
    const { fid, did } = req.params;
    const faculty = await Faculty.findById(fid);
    const dept = await Dept.findById(did);
    res.render("./dept/show.ejs", { faculty, dept });
});

app.get("/depts", (req, res)=> {
    res.render("./dept/index.ejs");
});

app.get("/dept/new", (req, res)=> {
    res.render("./dept/new.ejs");
});

app.get("/dept/edit", (req, res)=> {
    res.render("./dept/edit.ejs");
});

//Staff views
app.get("/:staffDept/staffs/:sid", async (req, res)=> {
    const { staffDept, sid } = req.params;
    const staff = await Staff.findById(sid);
    res.render("./staff/show.ejs", {staff: staff});
});

app.get("/staffs", (req, res)=> {
    res.render("./staff/index.ejs");
});

app.get("/staff/new", (req, res)=> {
    res.render("./staff/new.ejs");
});

app.get("/staff/edit", (req, res)=> {
    res.render("./staff/edit.ejs");
});

//Student views
app.get("/:did/students/:sid", async (req, res)=> {
    const { did, sid } = req.params;
    const student = await Student.findById(sid);
    res.render("./student/show.ejs", {student: student});
});

app.get("/students", (req, res)=> {
    res.render("./student/index.ejs");
});

app.get("/student/new", (req, res)=> {
    res.render("./student/new.ejs");
});

app.get("/student/edit", (req, res)=> {
    res.render("./student/edit.ejs");
});

//Staff quater views
app.get("/staff&quaters/:id", async (req, res)=> {
    const { id } = req.params;
    const staffQuater = await StaffQuater.findById(id);
    res.render("./staff quater/show.ejs", { staffQuater });
});

app.get("/staff&quaters", (req, res)=> {
    res.render("./staff quater/index.ejs");
});

app.get("/staff&quater/new", (req, res)=> {
    res.render("./staff quater/new.ejs");
});

app.get("/staff&quater/edit", (req, res)=> {
    res.render("./staff quater/edit.ejs");
});

//Library views
app.get("/libraries/:id", async (req, res)=> {
    const { id } = req.params;
    const library = await Library.findById(id);
    res.render("./library/show.ejs", { library });
});

app.get("/libraries", (req, res)=> {
    res.render("./library/index.ejs");
});

app.get("/library/new", (req, res)=> {
    res.render("./library/new.ejs");
});

app.get("/library/edit", (req, res)=> {
    res.render("./library/edit.ejs");
});

//Shelve views
app.get("/:lid/shelves/:sid", async (req, res)=> {
    const { lid, sid } = req.params;
    const library = await Library.findById(lid);
    const shelve = await Shelve.findById(sid);
    res.render("./shelve/show.ejs", { library: library, shelve: shelve});
});

app.get("/libraries/:lid/shelves", async (req, res)=> {
    const { lid } = req.params;
    const library = await Library.findById(lid);
    res.render("./shelve/index.ejs");
});

app.get("/shelve/new", (req, res)=> {
    res.render("./shelve/new.ejs");
});

app.get("/shelve/edit", (req, res)=> {
    res.render("./shelve/edit.ejs");
});

//Book views
app.get("/:lid/shelves/:sid/books/:bid", async (req, res)=> {
    const { lid, sid, bid } = req.params;
    const library = await Library.findById(lid);
    const shelve = await Shelve.findById(sid);
    const book = await Book.findById(bid);
    res.render("./book/show.ejs", { library: library, shelve: shelve, book: book});
});

app.get("/libraries/:lid/shelves/:sid/books", async (req, res)=> {
    const { lid, sid } = req.params;
    const library = await Library.findById(lid);
    const shelve = await Shelve.findById(sid);
    res.render("./book/index.ejs");
});

app.get("/book/new", (req, res)=> {
    res.render("./book/new.ejs");
});

app.get("/book/edit", (req, res)=> {
    res.render("./book/edit.ejs");
});

//Hostel views
app.get("/hostels/:id", async (req, res)=> {
    const id = req.params.id;
    const hostel = await Hostel.findById(id);
    res.render("./hostel/show.ejs", { hostel });
});

app.get("/hostels", (req, res)=> {
    res.render("./hostel/index.ejs");
});

app.get("/hostel/new", (req, res)=> {
    res.render("./hostel/new.ejs");
});

app.get("/hostel/edit", (req, res)=> {
    res.render("./hostel/edit.ejs");
});

//Medical center views
app.get("/medical&center", async (req, res)=> {
    const medCenter = await MedCenter.findOne({centerId: "MOUAU/MC"});
    res.render("./medical center/show.ejs", {medCenter: medCenter});
});

app.get("/medical&center/new", (req, res)=> {
    res.render("./medical center/new.ejs");
});

app.get("/medical&center/edit", (req, res)=> {
    res.render("./medical center/edit.ejs");
});

//Medical center dept views
app.get("/medical&center&depts/:id", async (req, res)=> {
    const id = req.params.id;
    const medCenterDept = await MedCenterDept.findById(id);
    res.render("./medicalcenterdept/show.ejs", { medCenterDept });
});

app.get("/medical&center&depts", (req, res)=> {
    res.render("./medicalcenterdept/index.ejs");
});

app.get("/medical&center&dept/new", (req, res)=> {
    res.render("./medicalcenterdept/new.ejs");
});

app.get("/medical&center&dept/edit", (req, res)=> {
    res.render("./medicalcenterdept/edit.ejs");
});

//IT dept views
app.get("/it&dept",async (req, res)=> {
    const itDept = await ITDept.findOne({deptId: "MOUAU/IT"});
    res.render("./itdept/show.ejs", {itDept: itDept});
});

app.get("/it&dept/new", (req, res)=> {
    res.render("./itdept/new.ejs");
});

app.get("/it&dept/edit", (req, res)=> {
    res.render("./itdept/edit.ejs");
});

//Works service views
app.get("/works&service", async (req, res)=> {
    const worksService = await WorksService.findOne({serviceId: "MOUAU/WORKS"});
    res.render("./worksservice/show.ejs", { worksService });
});

app.get("/works&service/new", (req, res)=> {
    res.render("./worksservice/new.ejs");
});

app.get("/works&service/edit", (req, res)=> {
    res.render("./worksservice/edit.ejs");
});

//Works service dept views
app.get("/works&service&depts/:id", async (req, res)=> {
    const { id } = req.params;
    const dept = await WorksServiceDept.findById(id);
    res.render("./dept/show.ejs", { dept: dept});
});

app.get("/works&service&depts", (req, res)=> {
    res.render("./dept/index.ejs");
});

app.get("/works&service&dept/new", (req, res)=> {
    res.render("./worksservicedept/new.ejs");
});

app.get("/works&service&dept/edit", (req, res)=> {
    res.render("./dept/edit.ejs");
});

//User authentication views
//User signup view
app.get("/signup", (req, res)=> {
    res.render("./user/signup.ejs");
});

//User login view
app.get("/login", (req, res)=> {
    res.render("./user/login.ejs");
});

//Seed the application database starting from top-level (parent) documents
//Create and save school document
app.post("/", async (req, res)=> {
    const school = new School(req.body);
    await school.save();
    res.redirect("/");
})

//Faculty
app.post("/faculty", async (req, res)=> {
    const faculty = new Faculty(req.body);
    await faculty.save();
    const school = await School.findOne({acronym: "MOUAU"});
    school.faculties.push(faculty);
    await school.save();
    res.redirect(`/faculties/${faculty._id}`);
})

//Dept
app.post("/dept", async (req, res)=> {
    const dept = new Dept(req.body);
    await dept.save();
    const facultyId = dept.deptId.slice(0, -4);
    const faculty = await Faculty.findOne({facultyId: facultyId});
    faculty.depts.push(dept);
    await faculty.save();
    res.redirect(`faculties/${faculty._id}/depts/${dept._id}`);
})

//Staff
app.post("/staff", async (req, res)=> {
    //Create and save staff document
    const { staffQuaterInterest } = req.body;
    if (staffQuaterInterest === "on") {
        req.body.staffQuaterInterest = true
    } else {
        req.body.staffQuaterInterest = false
    }
    const staff = new Staff(req.body);
    await staff.save();

    //Make staff the VC if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LAW/25/1") {
        const school = await School.findOne({acronym: "MOUAU"});
        school.vc = staff;
        await school.save();
    } 

    //Make staff the registrar if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/ACC/25/5") {
        const school = await School.findOne({acronym: "MOUAU"});
        school.registrar = staff;
        await school.save();
    } 

    //Make staff the librarian for the main library if the given condition is met  and save
    if (staff.staffId === "MOUAU/STA/LIB/25/2") {
        const lib1 = await Library.findOne({libraryId: "MOUAU/LIB1"});
        lib1.librarian = staff;
        await lib1.save();
    } 

    //Make staff the hod serial dept for the main library if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/10") {
        const lib1 = await Library.findOne({libraryId: "MOUAU/LIB1"});
        for (const dept of lib1.depts) {
            if (dept.name === "Serial") {
                dept.hod = staff;
                await lib1.save();
            } 
        }
    } 

    //Make staff the indexing dept for the main library if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/9") {
        const lib1 = await Library.findOne({libraryId: "MOUAU/LIB1"});
        for (const dept of lib1.depts) {
            if (dept.name === "Indexing") {
                dept.hod = staff;
                await lib1.save();
            } 
        }
    } 

    //Make staff the hod binding dept for the main library if the given condition is met  and save
    if (staff.staffId === "MOUAU/STA/LIB/25/8") {
        const lib1 = await Library.findOne({libraryId: "MOUAU/LIB1"});
        for (const dept of lib1.depts) {
            if (dept.name === "Binding") {
                dept.hod = staff;
                await lib1.save();
            } 
        }
    } 

    //Make staff the hod ICT dept for the main library if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/7") {
        const lib1 = await Library.findOne({libraryId: "MOUAU/LIB1"});
        for (const dept of lib1.depts) {
            if (dept.name === "ICT") {
                dept.hod = staff;
                await lib1.save();
            } 
        }
    } 

    //Make staff the librarian for the library annex if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/11") {
        const lib2 = await Library.findOne({libraryId: "MOUAU/LIB2"});
        lib2.librarian = staff;
        await lib2.save();
    } 

    //Make staff the hod serial dept for the library annex if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/6") {
        const lib2 = await Library.findOne({libraryId: "MOUAU/LIB2"});
        for (const dept of lib2.depts) {
            if (dept.name === "Serial") {
                dept.hod = staff;
                await lib2.save();
            } 
        }
    } 

    //Make staff the indexing dept for the library annex if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/5") {
        const lib2 = await Library.findOne({libraryId: "MOUAU/LIB2"});
        for (const dept of lib2.depts) {
            if (dept.name === "Indexing") {
                dept.hod = staff;
                await lib2.save();
            } 
        }
    } 

    //Make staff the hod binding dept for the library annex if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/4") {
        const lib2 = await Library.findOne({libraryId: "MOUAU/LIB2"});
        for (const dept of lib2.depts) {
            if (dept.name === "Binding") {
                dept.hod = staff;
                await lib2.save();
            } 
        }
    } 

    //Make staff the hod ICT dept for the library annex if the given condition is met and save
    if (staff.staffId === "MOUAU/STA/LIB/25/3") {
        const lib2 = await Library.findOne({libraryId: "MOUAU/LIB2"});
        for (const dept of lib2.depts) {
            if (dept.name === "ICT") {
                dept.hod = staff;
                await lib2.save();
            } 
        }
    } 
    
    //Assign staff to a dept and save
    if (staff.dept === "Library Science" || staff.dept === "Information Science" || staff.dept === "Computer Engineering" || staff.dept === "Electrical and Electronics Engineering" || staff.dept === "Computer Science" || staff.dept === "Robotics" || staff.dept === "Law" || staff.dept === "Economics" || staff.dept === "Accounting" || staff.dept === "Medicine and Surgery" || staff.dept === "Medical Rehabilitation") {
        const dept = await Dept.findOne({name: staff.dept});
        if (dept.staff.length < 200) {
            dept.staff.push(staff);
            await dept.save();      
        } else {
            //Flash a message indicating that the maximum number of staff for the department has been reached
        }   
    }

    const mc =  staff.dept.substring(0, 15);  // "Medical Center ";
    if (staff.dept === mc+"Radiology" || staff.dept === mc+"Laboratory" || staff.dept === mc+"Registry" || staff.dept === mc+"Pharmacy" || staff.dept === mc+"Physiotherapy") {
        const dept = await MedCenterDept.findOne({name: staff.dept});
        if (dept.staff.length < 100) {
            dept.staff.push(staff);
            await dept.save();
        } else {
            //Flash a message indicating that the maximum number of staff for the department has been reached
        }
    }
    
    const w =  staff.dept.substring(0, 6);  // "Works ";
    if (staff.dept === w+"Electrical and Electronics" || staff.dept === w+"Mechanical" || staff.dept === w+"Sewage" || staff.dept === w+"Plumbing" || staff.dept === w+"Air Conditioning" || staff.dept === w+"Environmental") {
        const dept = await WorksServiceDept.findOne({name: staff.dept});
        if (dept.staff.length < 100) {
            dept.staff.push(staff);
            await dept.save();
        } else {
            //Flash a message indicating that the maximum number of staff for the department has been reached
        }
    }

    if (staff.dept === "Information Technology") {
        const dept = await ITDept.findOne({name: staff.dept});
        if (dept.staff.length < 100) {
            dept.staff.push(staff);
            await dept.save();
        } else {
            //Flash a message indicating that the maximum number of staff for the department has been reached
        }
    }

    if (staff.dept === "Library") {
        const lib1 = await Library.findOne({libraryId: "MOUAU/LIB1"});
        if (lib1.staff.length < 100) {
            lib1.staff.push(staff);
            await lib1.save();
        } else {
            const lib2 = await Library.findOne({libraryId: "MOUAU/LIB2"});
            if (lib2.staff.length < 100) {
                lib2.staff.push(staff);
                await lib2.save();
            } else {
                //Flash a message indicating that the maximum number of staff for each library has been reached
            }
        }
    }

    if (staff.dept === "Hostel") {
        const hostel1 = await Hostel.findOne({hostelId: "MOUAU/HOST1"});
        if (hostel1.staff.length < 50) {
            hostel1.staff.push(staff);
            await hostel1.save();
        } else {
            const hostel2 = await Hostel.findOne({hostelId: "MOUAU/HOST2"});
            if (hostel2.staff.length < 50) {
                hostel2.staff.push(staff);
                await hostel2.save();
            } else {
                const hostel3 = await Hostel.findOne({hostelId: "MOUAU/HOST3"});
                if (hostel3.staff.length < 50) {
                    hostel3.staff.push(staff);
                    await hostel3.save();
                } else {
                    //Flash a message indicating that the maximum number of staff for each hostel has been reached
                }
            }
        }
    }

    //Assign staff to any available staff quater if interested and save
    if (staff.staffQuaterInterest) {
        const staffQuater1 = await StaffQuater.findOne({staffQuaterId: "MOUAU/SQ1"});
        if (staffQuater1.numOfRooms > staffQuater1.occupants.length) {
            staffQuater1.occupants.push(staff);
            await staffQuater1.save();
        } else {
            const staffQuater2 = await StaffQuater.findOne({staffQuaterId: "MOUAU/SQ2"});
            if (staffQuater2.numOfRooms > staffQuater2.occupants.length) {
                staffQuater2.occupants.push(staff);
                await staffQuater2.save();
            } else {
                const staffQuater3 = await StaffQuater.findOne({staffQuaterId: "MOUAU/SQ3"});
                if (staffQuater3.numOfRooms > staffQuater3.occupants.length) {
                    staffQuater3.occupants.push(staff);
                    await staffQuater3.save();
                } else {
                    //Flash a message indicating that all the staff quater are fully occupied
                }
            }
        }
    }

    //Flash a message indicating successful creation of staff and redirect response to staff show page route
    res.redirect(`/${staff.dept}/staffs/${staff._id}`);
})

//Student
app.post("/student", async (req, res)=> {
    //Create and save student document
    if (req.body.hostelInterest === "on") {
        req.body.hostelInterest = true;
    } else {
        req.body.hostelInterest = false;
    }
    const student = new Student(req.body);
    await student.save();

    //Make student the SUG president if the given condition is met and save
    if (student.regNum === "MOUAU/STU/ACC/25/5") {
        const school = await School.findOne({acronym: "MOUAU"});
        school.sugPresident = student;
        await school.save();
    }

    //Make student the hostel governor for hostel1 if the given condition is met and save
    if (student.regNum === "MOUAU/STU/CME/25/1") {
        const hostel = await Hostel.findOne({hostelId: "MOUAU/HOST1"});
        hostel.hostelGovernor = student;
        await hostel.save();
    }

    //Make student the hostel governor for hostel2 if the given condition is met and save
    if (student.regNum === "MOUAU/STU/LAW/25/3") {
        const hostel = await Hostel.findOne({hostelId: "MOUAU/HOST2"});
        hostel.hostelGovernor = student;
        await hostel.save();
    }

    //Make student the hostel governor for hostel3 if the given condition is met and save
    if (student.regNum === "MOUAU/STU/MED/25/7") {
        const hostel = await Hostel.findOne({hostelId: "MOUAU/HOST3"});
        hostel.hostelGovernor = student;
        await hostel.save();
    }

    //Assign student to a dept and save
    const dept = await Dept.findOne({name: student.dept});
    if (dept.students.length < dept.numOfStudent) {
        dept.students.push(student);
        await dept.save();
    } else {
        //Flash a message indicating that the maximum number of student for this department has been reached
    }

    //Assign student to any available hostel if interested and save
    if (student.hostelInterest) {
        const hostel1 = await Hostel.findOne({hostelId: "MOUAU/HOST1"});
        if (hostel1.numOfRooms > hostel1.occupants.length) {
            hostel1.occupants.push(student);
            await hostel1.save();
        } else {
            const hostel2 = await Hostel.findOne({hostelId: "MOUAU/HOST2"});
            if (hostel2.numOfRooms > hostel2.occupants.length) {
                hostel2.occupants.push(student);
                await hostel2.save();
            } else {
                const hostel3 = await Hostel.findOne({hostelId: "MOUAU/HOST3"});
                if (hostel3.numOfRooms > hostel3.occupants.length) {
                    hostel3.occupants.push(student);
                    await hostel3.save();
                } else {
                    //Flash a message indicating that all the hostel are fully occupied
                }
            }
        }
    } 

    //Flash a message indicating successful creation of student and redirect response to student show page route
    res.redirect(`/${dept._id}/students/${student._id}`);
})

//Staff quater
app.post("/staff&quater", async (req, res)=> {
    const staffQuater = new StaffQuater(req.body);
    await staffQuater.save();
    const school = await School.findOne({acronym: "MOUAU"});
    school.staffQuaters.push(staffQuater);
    await school.save();
    res.redirect(`/staff&quaters/${staffQuater._id}`);
})

//Library
app.post("/library", async (req, res)=> {
    //Create and save library document
    req.body.depts = [];
    if (req.body.libraryId === "MOUAU/LIB1") {
        for (const deptName of req.body.deptNames) {
            req.body.depts.push({name: deptName});
        };
    } 
    if (req.body.libraryId === "MOUAU/LIB2") {
        for (const deptName of req.body.deptNames) {
            req.body.depts.push({name: deptName});
        };
    }
    const library = new Library(req.body);
    await library.save();

    //Assign library to school and save i.e push library into school array of libraries and save
    const school = await School.findOne({acronym: "MOUAU"});
    school.libraries.push(library);
    await school.save();
    res.redirect(`/libraries/${library._id}`);
})

//Shelve
app.post("/shelve", async (req, res)=> {
    const shelve = new Shelve(req.body);
    await shelve.save();
    const libraryId = shelve.shelveId.substring(0, 10);
    const library = await Library.findOne({libraryId: libraryId}); 
    library.shelves.push(shelve);
    await library.save();
    res.redirect(`/${library._id}/shelves/${shelve._id}`);
})

//Book
app.post("/book", async (req, res)=> {
    const book = new Book(req.body);
    await book.save();
    const shelveId = book.bookId.substring(0, 15);
    const shelve = await Shelve.findOne({shelveId: shelveId});
    shelve.books.push(book);
    await shelve.save();
    const libraryId = book.bookId.substring(0, 10);
    const library = await Library.findOne({libraryId: libraryId});
    res.redirect(`/${library._id}/shelves/${shelve._id}/books/${book._id}`);
})

//Hostel
app.post("/hostel", async (req, res)=> {
    const hostel = new Hostel(req.body);
    await hostel.save();
    const school = await School.findOne({acronym: "MOUAU"});
    school.hostels.push(hostel);
    await school.save();
    res.redirect(`/hostels/${hostel._id}`);
})

//Medical center
app.post("/medical&center", async (req, res)=> {
    const medCenter = new MedCenter(req.body);
    await medCenter.save();
    const school = await School.findOne({acronym: "MOUAU"});
    school.medCenter = medCenter;
    await school.save();
    res.redirect("/medical&center");
})

//Medical center dept
app.post("/medical&center&dept", async (req, res)=> {
    const dept = new MedCenterDept(req.body);
    await dept.save();
    const centerId = dept.deptId.substring(0, 12);
    const medCenter = await MedCenter.findOne({centerId: centerId});
    medCenter.depts.push(dept);
    await medCenter.save();
    res.redirect(`/medical&center&depts/${dept._id}`);
})

//IT dept
app.post("/it&dept", async (req, res)=> {
    const itDept = new ITDept(req.body);
    await itDept.save();
    const school = await School.findOne({acronym: "MOUAU"});
    school.itDept = itDept;
    await school.save();
    res.redirect("/it&dept");
})

//Works service
app.post("/works&service", async (req, res)=> {
    const worksService = new WorksService(req.body);
    await worksService.save();
    const school = await School.findOne({acronym: "MOUAU"});
    school.worksService = worksService;
    await school.save();
    res.redirect("/works&service");
})

//Works service dept
app.post("/works&service&dept", async (req, res)=> {
    const dept = new WorksServiceDept(req.body);
    await dept.save();
    const serviceId = dept.deptId.substring(0, 11);
    const worksService = await WorksService.findOne({serviceId: serviceId});
    worksService.depts.push(dept);
    await worksService.save();
    res.redirect(`/works&service&depts/${dept._id}`);
})

//Review
app.post("/review", async (req, res)=> {
    const review = new Review(req.body);
    await review.save();
    const school = await School.findOne({acronym: "MOUAU"});
    school.reviews.push(review);
    await school.save();
    res.redirect("/");
})


//User authentication
//Sign up user
app.post("/signup", async (req, res)=> {
    const user = new User(req.body);
    await user.save();
    res.redirect("/");
})

//Log in user
app.post("/login", async (req, res)=> {
    const user = new User(req.body);
    await user.save();
    res.redirect("/");
})

//Listen for connection event
app.listen(port, ()=> {
    console.log("Listening on port " + port);
});