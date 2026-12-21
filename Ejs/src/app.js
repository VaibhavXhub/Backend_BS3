import express from 'express';
import morgan from 'morgan'
import path from 'path'

const app = express()

app.use(express.json())
app.use(morgan("dev"))

// -------------------------------- EJS SETUP ----------------------------------
app.set("view engine","ejs")
app.set("views",path.join(path.resolve(),"views"))

app.use(express.static(path.join(path.resolve(),"public")))

app.get("/api/health",(req,res)=>{
    res.status(200).json({
        status:"ok"
    })
})

app.get("/",(req,res)=>{
    res.render("index",{
        users:
        [
            {
                name:"Vaibhav",
                age:18
            },
            {
                name:"Vaibhav2",
                age:100
            },
            {
                name:"Vaibhav3",
                age:18
            },
        ]
    })
})

export default app;