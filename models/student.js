const {Schema, model} = require("mongoose");

const Image = require("./image.js");
const { studentDeptNames, studentRegNums } = require("../resources/students.js");

const studentSchema = new Schema({
    regNum: {
        type: "String",
        unique: true,
        required: true,
        enum: studentRegNums
    },
    fullname: {
        type: String, 
        required: true
    },
    dept: {
        type: String,
        required: true,
        enum: studentDeptNames
    },
    addmissionYear: {
        type: Number, 
        required: true,
        min: 2025,
        max: 2099
    },
    hostelInterest: {
        type: Boolean,
        required: true
    },
    age: {
        type: Number,
        required: true,
        min: 16,
        max: 100
    },
    gender: {
        type: "String",
        enum: ["male", "female"],
        required: true,
        lowercase: true
    },
    courseOfStudy: {
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    stateOfOrigin: {
        type: String,
        required: true
    },
    lgaOfOrigin: {
        type: String,
        required: true
    },
    highestQualification: {
        type: String,
        required: true
    },
    profBodies: [
        {
            name: String,
        }
    ],
    publications: [
        {
            title: String,
        }
    ],
    numOfpublications: {
        type: Number,
        min: 0
    },
    level: {
        type: Number,
        required: true,
        enum: [100, 200, 300, 400, 500, 600, 700]
    },
    description: {
        type: "String",
        unique: true,
        required: true
    },
    currentGPA: {
        type: Number,
        required: true,
        min: 0,
        max: 5
    },
    currentCGPA: {
        type: Number,
        required: true,
        min: 0,
        max: 5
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
    images: [
        {
            type: Schema.Types.ObjectId,
            ref: "Image"
        }
    ]
})

module.exports = model("Student", studentSchema);