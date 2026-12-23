import config from "./config.js";
import mongoose from "mongoose";

const connectToDb = async () => {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("Connected to DB");
  } catch (error) {
    console.log("Connection failed to Mongo DB server", error.message);
  }
};

export default connectToDb;
