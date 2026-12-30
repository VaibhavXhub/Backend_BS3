import mongoose from "mongoose";
import config from "./config.js";

const connectToDB= async ()=>{
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log("Database connected")
        
    } catch (error) {
        throw new Error("Database connection failed")
    }
}

export default connectToDB;