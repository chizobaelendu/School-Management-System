const { Schema, model } = require("mongoose");

const Book = require("./book.js");
const { shelveNames, shelveIds } = require("../resources/shelves.js");

const shelveSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        enum: shelveNames
    },
    shelveId: {
        type: String,
        required: true,
        unique: true,
        enum: shelveIds
    },
    books: [
        {
            type: Schema.Types.ObjectId,
            ref: "Book",
            unique: true
        }
    ]
});

module.exports = model("Shelve", shelveSchema);