const {Schema, model} = require("mongoose");
const Staff = require("./staff.js");
const Dept = require("./dept.js");
const Image = require("./image.js");
const faculties = require("../resources/faculties.js")

const facultySchema = new Schema({
    facultyId: {
        type: "String",
        unique: true,
        required: true,
        enum: faculties.facultyIds
    },
    name: {
        type: String, 
        unique: true,
        required: true,
        enum: faculties.facultyNames
    },
    dean: {
        type: Schema.Types.ObjectId,
        ref: "Staff",
        unique: true
    },
    depts: [
        {
            type: Schema.Types.ObjectId,
            ref: "Dept",
            unique: true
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
    images: [
        {
            type: Schema.Types.ObjectId,
            ref: "Image"
        }
    ]
})

module.exports = model("Faculty", facultySchema);