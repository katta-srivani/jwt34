// import the model

const User=require("../models/user");

//POST API -> CREATE THE USER
exports.createUser=async(req,res) =>{

try{
    //extract the data fro the request body
    const{name,email}=req.body;

    //creating the new server

    const user=new User({
        name:name,
        email:email
    })
    //save the document in the mongodb

    const savedUser=await user.save()

    //send the response
    res.status(201).json({
        message:"User created succesfully",
        data:savedUser
    })

}
catch(error){
    console.log("server error",error);
    
}
}

exports.getUsers =async(req,res) =>{
    try{
        //retrieving all the user information from the database
        const users=await User.find();

        //send the response
        res.status(200).json({
            message:"users fetched successfully",
            data:users
        })
    }
    catch(error){
        res.status(500).json({
            message:"Error fetching the users",
            error:error.message
        })
    }
}