const {Schema, model} = require("mongoose");

const Staff = require("./staff.js");
const WorksServiceDept = require("./worksservicedept.js");
const Image = require("./image.js");
const { worksServiceName, worksServiceId } = require("../resources/works service.js");

const worksServiceSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        enum: worksServiceName
    },
    serviceId: {
        type: String,
        required: true,
        unique: true,
        enum: worksServiceId
    },
    director: {
        type: Schema.Types.ObjectId,
        ref: "Staff",
        unique: true
    },
    depts: [
        {
            type: Schema.Types.ObjectId,
            ref: "WorksServiceDept",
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

module.exports = model("WorksService", worksServiceSchema);