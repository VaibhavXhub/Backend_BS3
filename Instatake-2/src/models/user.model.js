import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    unique: [true, "username should be unique"],
    lowercase: [true, "username must be lower case"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    unique: [true, "Email must be unique"],
    lowercase: [true, "Email must be lower case"],
  },
  password: {
    required: [true, "password is required"],
    trim: true,
    type: String,
  },
});


userSchema.pre("save",async function(){
    if(this.isModified("password"))
    {
        this.password = await bcrypt.hash(this.password,10)
    }
})

userSchema.methods.comparePassword = async (candidatePassword)=>{
    return bcrypt.compare(candidatePassword,this.password) // jis use ke liye call hoga this.password uska data base me stored password hai and candidate password user ke side se enter kiya hua password 
}

const userModel = mongoose.model("Users",userSchema)

export default userModel;