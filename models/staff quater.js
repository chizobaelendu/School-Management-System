const {Schema, model} = require("mongoose");

const Staff = require("./staff.js");
const Image = require("./image.js");
const { staffQuaterNames, staffQuaterIds } = require("../resources/staffquaters.js");

const staffQuaterSchema = new Schema({
    staffQuaterId: {
        type: "String",
        required: true,
        unique: true,
        enum: staffQuaterIds
    },
    name: {
        type: String, 
        required: true,
        unique: true,
        enum: staffQuaterNames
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
    overseer: {
        type: Schema.Types.ObjectId, 
        ref: "Staff",
        unique: true
    },
    occupants: [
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

module.exports = model("StaffQuater", staffQuaterSchema);