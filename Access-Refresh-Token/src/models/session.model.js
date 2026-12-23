import mongoose from 'mongoose'


const sessionSchema = await mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users",
        required:true,
    },
    refreshToken:{
        type:String,
        required:true
    }
},
{
    timestamps:true
})


const sessionModel = mongoose.model("Sessions",sessionSchema)

export default sessionModel;