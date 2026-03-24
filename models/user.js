const { Schema, model } = require("mongoose");

const userSchema = new Schema({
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
    }
});

const User = model("User", userSchema);
module.exports = User;