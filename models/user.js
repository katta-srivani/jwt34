const mongoose = require("mongoose");

// creating the schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    }
}, { timestamps: true });

// creating the model
const User = mongoose.model("User", userSchema);

// exporting the model
module.exports = User;