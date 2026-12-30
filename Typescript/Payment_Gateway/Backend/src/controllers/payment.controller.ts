import type { Request, Response } from "express";
import type { createOrderRequestBody, verifyPaymentRequestBody } from "../types/payment/payment.types.js";
import { getAuthenticatedUser } from "../middlewares/auth.middleware.js";
import { getProductById } from "../dao/product.dao.js";
import { createRazorpayOrder,verifyRazorpayPayment } from "../services/razorpay.service.js";
import { createPayment } from "../dao/payment.dao.js";
import { makeStatusPaid } from "../dao/payment.dao.js";

export const createOrder = async (
  req: Request<Record<string, never>, unknown, createOrderRequestBody>,
  res: Response,
) => {
  const user = getAuthenticatedUser(req);
  const { productId } = req.body;
  if (!productId) {
    return res.status(404).json({
      message: "Product id is required",
    });
  }

  const product = await getProductById(productId);

  if (!product) {
    return res.status(404).json({
      message: "Invalid product id ",
    });
  }
  const order = await createRazorpayOrder(product.price, product.currency);

  const payment = await createPayment({
    status:"created",
    user: user.id,
    product: product._id,
    orderId: order.id,
    amount: `${product.price}`,
    currency: product.currency,
  });

  return res.status(201).json({
    message:"Payment created successfully",
    order:{
        id:order.id,
        amount:order.amount,
        currency:order.currency
    },
    product:product
  })
};


export const verifyPayment = async (req:Request<Record<string,never>,unknown,verifyPaymentRequestBody>,res:Response)=>{
  const user = getAuthenticatedUser(req);
  const {orderId, paymentId,signature} = req.body

  if(!orderId || !paymentId || !signature)
  {
    return res.status(400).json({
      message:"Missing one of the orderId,paymentId and signature"
    })
  }
  const isVerifyPayment = verifyRazorpayPayment(orderId,paymentId,signature) 

  if(!isVerifyPayment)
  {
    return res.status(404).json({
      message:"Invalid payment"
    })
  }

  //changing the status from corrected to passed
  
  const payment = await  makeStatusPaid(orderId,paymentId,signature)

  if(!payment)
  {
    return res.status(404).json({
      message:"Payment not found",
      payment:payment
    })
  }

  return res.status(200).json({
    message:"Payment successfull",
    paymentDetail:payment
  })


}