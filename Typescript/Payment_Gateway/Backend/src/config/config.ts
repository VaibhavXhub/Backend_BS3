import { config } from "dotenv";


config();

if(!process.env.RAZORPAY_API_KEY_ID)
{
    throw new Error("razorpay api key ID is not configured in the .env file ")
}


if(!process.env.RAZORPAY_API_KEY_SECRET)
{
    throw new Error("razorpay api key secret is not configured in the .env file ")
}
if(!process.env.MONGO_URI)
{
    throw new Error("Mongo uri is not declared inside the .env file")
}

const _config = {
    RAZORPAY_API_KEY_ID:process.env.RAZORPAY_API_KEY_ID,
    RAZORPAY_API_KEY_SECRET:process.env.RAZORPAY_API_KEY_SECRET,
    MONGO_URI:process.env.MONGO_URI
}

export default Object.freeze(_config)