const express=require("express");
//create the router object

const router=express.Router();

const userController=require("../controller/userController");

//post api routes
router.post("/users",userController.createUser);

router.get("/getusers", userController.getUsers);

//export the router

module.exports=router;