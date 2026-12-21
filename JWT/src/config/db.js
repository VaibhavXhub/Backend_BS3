import mongoose from "mongoose";

let connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/JWT");

    console.log("Conneted to the database");
  } catch (error) {
    console.error(error)
  }
};

export default connectDB;
