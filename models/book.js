const { Schema, model } = require("mongoose");
const bookIds = require("../resources/books.js"); 

const bookSchema = new Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    bookId: {
        type: String,
        required: true,
        unique: true,
        enum: bookIds
    },
    imageUrl: {
        type: String,
        required: true,
        unique: true
    }
});

module.exports = model("Book", bookSchema);