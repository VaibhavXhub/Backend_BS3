import mongoose from "mongoose";

const userSchema= await mongoose.Schema({
    username:{
        type:String,
        required:[true,"username is required"],
        unique:[true,"username must be unique"],
        trim:true
    },
    email:
    {
        type:String,
        required:[true,"email is required"],
        unique:[true,"email must be unique"],
        trim:true
    },
    password:{
        type:String,
        required:true,
        select:false // while using the findone and fetching the details user's password from the db will not be sent while login we will use .select("+password") to bring the password for verification during login
    }
},
{
    timestamps:true
})


const userModel = mongoose.model("Users",userSchema)

export default userModel;