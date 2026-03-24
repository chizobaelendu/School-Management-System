const {Schema, model} = require("mongoose");
const Staff = require("./staff.js");
const Shelve = require("./shelve.js");
const Image = require("./image.js");
const { libraryNames, libraryIds } = require("../resources/libraries.js");

const librarySchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        enum: libraryNames
    },
    libraryId: {
        type: String,
        required: true,
        unique: true,
        enum: libraryIds
    },
    librarian: {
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
            name: {
                type: String,
                required: true,
                unique: true
            },
            hod: {
                type: Schema.Types.ObjectId,
                ref: "Staff",
                unique: true
            }
        }
    ],
    staff: [
        {
            type: Schema.Types.ObjectId,
            ref: "Staff",
            unique: true
        }
    ],
    shelves: [
        {
            type: Schema.Types.ObjectId,
            ref: "Shelve",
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

module.exports = model("Library", librarySchema);