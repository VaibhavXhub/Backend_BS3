import mongoose from 'mongoose'
import _config from "./config.js"

const connectDB = async ()=>{
    await mongoose.connect(_config.MONGO_URI);
    console.log("Connected to the database")
}

export default connectDB;