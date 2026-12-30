import type { InferSchemaType,Types } from "mongoose";
import { Schema,model } from "mongoose";

export const paymentSchema = new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"users",
        required:true,
    },
    product:{
        type:Schema.Types.ObjectId,
        ref:"products",
        required:true
    },
    orderId:{
        type:String,
        required:true
    },
    paymentId:{
        type:String,
    },
    signature:{
        type:String
    },
    status:{
        type:String,
        enum:["created" ,"paid" ,"failed"],
        default:"created"
    },
    amount:{
        type: String,
        required: true,
    },
    currency:{
        type: String,
        required: true,
    }
},{
    timestamps:true
})

export type paymentSchema = InferSchemaType<typeof paymentSchema> ;

export const paymentModel = model("payments",paymentSchema)