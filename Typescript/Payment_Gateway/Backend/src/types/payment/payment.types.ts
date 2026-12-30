import type { paymentSchema } from "../../models/payment.schema.js";

export type PaymentInput = Omit<paymentSchema, "createdAt" | "updatedAt" | "signature" | "paymentId" | "user" > &{
    user:string  // initial paymentSchema me user ObjectId hai ** chances of error
}

export type paymentData = paymentSchema;

export type createOrderRequestBody ={
    productId?:string
}

export type verifyPaymentRequestBody={
    orderId?:string;
    paymentId?:string;
    signature?:string;
}