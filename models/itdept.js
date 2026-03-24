const {Schema, model} = require("mongoose");
const Staff = require("./staff.js");
const Image = require("./image.js");
const { itDept, itDeptId } = require("../resources/itdept.js");

const itDeptSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        enum: itDept
    },
    director: {
        type: Schema.Types.ObjectId,
        ref: "Staff",
        unique: true
    },
    deptId: {
        type: String,
        required: true,
        unique: true,
        enum: itDeptId
    },
    staff: [
        {
            type: Schema.Types.ObjectId,
            ref: "Staff",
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
    description: {
        type: "String", 
        required: true,
        unique: true
    },
    images: [
        {
            type: Schema.Types.ObjectId,
            ref: "Image"
        }
    ]
})

module.exports = model("ITDept", itDeptSchema);