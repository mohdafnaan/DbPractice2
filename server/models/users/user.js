import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullName : {
            type : String,
            require : true,
            trim : true
        },
        email : {
            type : String,
            require : true,
            trim : true
        },
        phone : {
            type : String,
            require : true,
            trim : true
        },
        age : {
            type : Number,
            require : true,
            minlength : [18, "Minimum age is 18"],
            maxlength : [80, "minimum age is 80"]
        },
        gender : {
            type : String,
            enum : ["male","female","Others"]
        },
        isActive : {
            type : Boolean,
            default : false
        },
        address : {
            type : String,
            require : true,

        },
        password : {
            type : String,
            require : true
        }
    },
    {
        timestamps : true
    }
)

const userModel = mongoose.model("users",userSchema);

export default userModel;