import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import 'dotenv/config'


connectDB()

app.listen(3000,()=>{
    console.log("Server is listening on port 3000")
})