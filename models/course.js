const {Schema, model} = require("mongoose");
const Staff = require("./staff.js");
const Image = require("./image.js");

const courseSchema = new Schema({
    courseId: {
        type: "String",
        unique: true,
        required: true
    },
    name: {
        type: String, 
        unique: true,
        required: true
    },
    deptTaught: {
        type: String,
        required: true
    },
    levelTaught: {
        type: Number, 
        enum: [100, 200, 300, 400, 500, 600, 700],
        required: true
    },
    description: {
        type: "String", 
        unique: true,
        required: true
    },
    //Do not require a field (path/property) that has its own model for easy update
    lecturers: [
        {
            type: Schema.Types.ObjectId, 
            ref: "Staff",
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

module.exports = model("Course", courseSchema);