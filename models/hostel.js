const {Schema, model} = require("mongoose");
const Student = require("./student.js");
const Staff = require("./staff.js");
const Image = require("./image.js");
const { hostelNames, hostelIds } = require("../resources/hostels.js");

const hostelSchema = new Schema({
    hostelId: {
        type: "String",
        required: true,
        unique: true,
        enum: hostelIds
    },
    name: {
        type: String, 
        required: true,
        unique: true,
        enum: hostelNames
    },
    numOfRooms: {
        type: "Number",
        required: true,
        min: 160,
        max: 200
    },
    numOfOccupants: {
        type: "Number",
        required: true,
        min: 160,
        max: 200
    },
    hostelGovernor: {
        type: Schema.Types.ObjectId, 
        ref: "Student",
        unique: true
    },
    staff: [
        {
            type: Schema.Types.ObjectId,
            ref: "Staff",
            unique: true
        }
    ],
    occupants: [
        {
            type: Schema.Types.ObjectId,
            ref: "Student",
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

module.exports = model("Hostel", hostelSchema);