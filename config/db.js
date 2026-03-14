// import the mongoose library
const mongoose = require("mongoose");

// function to connect the database
const connectDB = async () => {
    try {
        // connecting the mongodb using mongodb url
        await mongoose.connect(process.env.MONGO_URL);

        console.log("✅ mongodb connected successfully");
    }
    catch (error) {
        console.log("❌ Database connection error:", error.message);
    }
}

// export the function
module.exports = connectDB;