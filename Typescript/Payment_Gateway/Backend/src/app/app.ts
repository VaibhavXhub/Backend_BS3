import express from 'express'
import morgan from 'morgan';
import authRouter from '../routes/auth.routes.js';
import paymentRouter from '../routes/payment.routes.js';
import cors from "cors";
import productRouter from '../routes/product.routes.js';


const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(morgan("dev"))
app.use(express.json())

app.use("/api/v1/auth",authRouter)
app.use("/api/v1/payments",paymentRouter)
app.use("/api/v1/products",productRouter)




app.get("/health",(req,res)=>{
res.status(200).json({
    message:"Server is healthy"
})
})


export default app;