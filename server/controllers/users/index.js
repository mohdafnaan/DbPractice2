import express from "express";
import bcrypt from "bcrypt"
import userModel from "../../models/users/user.js";
const router = express.Router();

router.get("/getallusers",async (req,res)=>{
    try {
        let users = await userModel.find()
        res.status(200).json({msg : users})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
router.post("/register",async (req,res)=>{
    try {
        let userInput = req.body;
        userInput.password = await bcrypt.hash(userInput.password,10)
        await userModel.create(userInput);
        res.status(200).json({msg : "account created sucessfully"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
// router.get("/:id",async (req,res)=>{
//     try {
//         let id = req.params.id;
//         let user = await userModel.findById(id)
//         res.status(200).json({msg : user})
//     } catch (error) {
//         console.log(error);
//         res.status(500).json({msg : error})
//     }
// })

router.get("/:id",async (req,res)=>{
    try {
        let id = req.params.id;
        let user = await userModel.findOne({_id : id})
        res.status(200).json({msg : user})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
router.post("/email",async (req,res)=>{
    try {
        let email = req.body.email
        let user = await userModel.findOne({email})
        res.status(200).json({msg : user})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})

router.post("/updatebyemail",async (req,res)=>{
    try {
        let email = req.body.email
        let upadtingData = req.body
        let user = await userModel.findOneAndUpdate(
            {email},
            upadtingData,
            {new : true}
        )
        res.status(200).json({msg : user})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})

router.delete("/user/:id",async (req,res)=>{
    try {
        let id  = req.params.id;
        let user = await userModel.findByIdAndDelete(id);
        res.status(200).json({msg : user,msg2 : "user deleted  sucessfully"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
router.delete("/delete/email",async (req,res)=>{
    try {
        let email  = req.body.email;
        let user = await userModel.findOneAndDelete(email);
        if(!user){
            return res.status(400).json({msg : "user not found"})
        }
        res.status(200).json({msg : user,msg2 : "user deleted  sucessfully"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
router.delete("/deleteall",async(req,res)=>{
    try {
        await userModel.deleteMany();
        res.status(200).json({msg : "all users deleted"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg : error})
    }
})
export default router;