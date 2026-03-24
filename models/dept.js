const {Schema, model} = require("mongoose");
const Staff = require("./staff.js");
const Student = require("./student.js");
const Course = require("./course.js");
const Image = require("./image.js");
const depts = require("../resources/depts.js");

const deptSchema = new Schema({
    deptId: {
        type: "String",
        unique: true,
        required: true,
        enum: depts.deptIds
    },
    name: {
        type: String, 
        required: true,
        unique: true,
        enum: depts.deptNames
    },
    //Do not require a field (path/property) that has its own model for easy update
    hod: {
        type: Schema.Types.ObjectId,
        ref: "Staff",
        unique: true 
    },
    staff: [
        {
            type: Schema.Types.ObjectId,
            ref: "Staff",
            unique: true
        }
    ],
    description: {
        type: "String",
        required: true,
        unique: true
    },
    students: [
        {
            type: Schema.Types.ObjectId,
            ref: "Student", 
            unique: true
        }
    ],
    phoneNumber: {
        type: "Number", 
        required: true,
        unique: true,
        min: 1
    },
    email: {
        type: "String", 
        required: true,
        unique: true,
        lowercase: true
    },
    numOfStudent: {
        type: "Number", 
        max: 1500,
        min: 1000,
        required: true
    },
    programDuration: {
        type: "Number", 
        enum: [4, 5],
        required: true
    },
    courses: [
        {
            type: Schema.Types.ObjectId,
            ref: "Course",
            unique: true
        }
    ],
    tuition: {
        type: Number,
        required: true,
        min: 100000,
        max: 200000
    },
    images: [
        {
            type: Schema.Types.ObjectId,
            ref: "Image"
        }
    ]
})

const Dept = model("Dept", deptSchema);
module.exports = Dept;