const {Schema, model} = require("mongoose");

const Image = require("./image.js");
const staffQuater = require("./staff quater.js");

const { staffDepts, staffIds } = require("../resources/staffs.js");

const staffSchema = new Schema({
    staffId: {
        type: "String",
        unique: true,
        required: true,
        enum: staffIds
    },
    fullname: {
        type: String, 
        unique: true,
        required: true
    },
    appointYear: {
        type: Number,
        required: true,
        min: 2025,
        max: 2099
    },
    staffQuaterInterest: {
        type: Boolean,
        required: true
    },
    designation: {
        type: String, 
        required: true
    },
    age: {
        type: Number,
        required: true,
        min: 18,
        max: 100
    },
    gender: {
        type: "String",
        enum: ["male", "female"], //enum option is a server-side data validator whereas select HTML element is a client-side data validator
        required: true,
        lowercase: true
    },
    dept: {
        type: String,
        required: true,
        enum: staffDepts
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
        required: true,
        enum: ["FSLC", "SSCE", "BSc", "MSc", "PhD"]
    },
    profBodies: [
        {
            type: String,
            enum: ["ICAN", "NMA", "NUJ", "NBA", "COREN"]
        }
    ],
    publications: [
        {
            type: String,
        }
    ],
    numOfpublications: {
        type: Number,
        min: 1,
        max: 50
    },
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

module.exports = model("Staff", staffSchema);