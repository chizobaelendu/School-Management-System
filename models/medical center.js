const {Schema, model} = require("mongoose");
const staff = require("./staff");
const MedCenterDept = require("./medicalcenterdept.js");
const Image = require("./image.js");
const { medicalCenterName, medicalCenterId } = require("../resources/medical center.js");

const medCenterSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        enum: medicalCenterName
    },
    centerId: {
        type: String,
        required: true,
        unique: true,
        enum: medicalCenterId
    },
    director: {
        type: Schema.Types.ObjectId, 
        ref: "Staff",
        unique: true
    },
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
    depts: [
        {
            type: Schema.Types.ObjectId,
            ref: "MedCenterDept",
            unique: true
        }
    ],
    images: [
        {
            type: Schema.Types.ObjectId,
            ref: "Image"
        }
    ]
})

module.exports = model("MedCenter", medCenterSchema);