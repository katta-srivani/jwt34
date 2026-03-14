//import the express
const express=require("express");

require("dotenv").config();

//import the connection
const connectDB=require("./config/db");

const userRoutes=require("./routes/userRoutes");

//create the expressapp
const app=express();

//middleware to parse the JSON data

app.use(express.json())

//connecting the database

connectDB();

//use the routes

app.use("/", userRoutes);

//read the port number from .env
const PORT=process.env.PORT;

app.listen(PORT, () =>{
    console.log("server is running at the port number 5004");
    
})