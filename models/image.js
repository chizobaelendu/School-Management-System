const {Schema, model} = require("mongoose");

const imageSchema = new Schema({
    filename: {
        type: String,
        required: true
    },
    fileUrl: {
        type: String,
        required: true
    }
});

module.exports = model("Image", imageSchema);