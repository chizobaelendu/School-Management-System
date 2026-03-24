const {Schema, model} = require("mongoose");
const Staff = require("./staff.js");
const Image = require("./image.js");
const { medicalCenterDepts, medicalCenterDeptIds } = require("../resources/medical center depts.js");

const medCenterDeptSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        enum: medicalCenterDepts
    },
    deptId: {
        type: String,
        required: true,
        unique: true,
        enum: medicalCenterDeptIds
    },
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
    images: [
        {
            type: Schema.Types.ObjectId,
            ref: "Image"
        }
    ]
})

module.exports = model("MedCenterDept", medCenterDeptSchema);