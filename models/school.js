//Import Node packages
const {Schema, model} = require("mongoose");

//Import referenced models
const Staff = require("./staff.js");
const Student = require("./student.js");
const Faculty = require("./faculty.js");
const StaffQuater = require("./staff quater.js");
const Library = require("./library.js");
const Hostel = require("./hostel.js");
const Review = require("./review.js");
const MedCenter = require("./medical center.js");
const ITDept = require("./itdept.js");
const WorksServiceDept = require("./worksservicedept.js");
const Image = require("./image.js");

//Import resources
const { name, acronym, location } = require("../resources/school.js");


const schoolSchema = new Schema({
    name: {
        type: String,
        required: true,
        enum: name
    },
    acronym: {
        type: String, 
        unique: true,
        required: true,
        enum: acronym
    },
    vc: {
        type: Schema.Types.ObjectId,
        ref: "Staff",
        unique: true
    },
    sugPresident: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        unique: true
    },
    faculties: [
        {
            type: Schema.Types.ObjectId,
            ref: "Faculty",
            unique: true
        }
    ],
    staffQuaters: [
        {
            type: Schema.Types.ObjectId,
            ref: "StaffQuater",
            unique: true
        }
    ],
    libraries: [
        {
            type: Schema.Types.ObjectId,
            ref: "Library",
            unique: true
        }
    ],
    hostels: [
        {
            type: Schema.Types.ObjectId,
            ref: "Hostel",
            unique: true
        }
    ],
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    description: {
        type: "String",
        unique: true,
        required: true
    },
    phoneNumber: {
        type: "Number", 
        unique: true,
        required: true,
        min: 1
    },
    email: {
        type: "String", 
        required: true,
        unique: true,
        lowercase: true
    },
    website: {
        type: "String", 
        required: true,
        unique: true,
        lowercase: true
    },
    location: {
        type: "String", 
        required: true,
        enum: location
    },
    medCenter: {
        type: Schema.Types.ObjectId,
        ref: "MedCenter",
        unique: true
    },
    itDept: {
        type: Schema.Types.ObjectId,
        ref: "ITDept",
        unique: true
    },
    worksService: {
        type: Schema.Types.ObjectId,
        ref: "WorksService",
        unique: true
    },
    images: [
        {
            type: Schema.Types.ObjectId,
            ref: "Image"
        }
    ]
})

module.exports = model("School", schoolSchema);