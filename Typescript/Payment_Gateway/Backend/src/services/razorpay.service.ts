import Razorpay from "razorpay";
import config from "../config/config.js"
import { validatePaymentVerification, type RazorpayVerifyPayment } from "razorpay/dist/utils/razorpay-utils.js";

const razorpayInstance = new Razorpay({
  key_id: config.RAZORPAY_API_KEY_ID,
  key_secret: config.RAZORPAY_API_KEY_SECRET,
});

type RazorayOrder = {
  id: string;
  amount: string;
  currency: string;
};

export const createRazorpayOrder = async (
  amount: number,
  currency: string,
): Promise<RazorayOrder> => {
  const options = {
    amount: amount * 100, // amount in paisa
    currency: currency,
  };

  const order = await razorpayInstance.orders.create(options);

  return {
    id: order.id,
    amount: `${order.amount}`,
    currency: `${order.currency}`,
  };
};

export const verifyRazorpayPayment = async (orderId:string, paymentId:string,signature:string) :Promise<boolean>=>{
  const options :RazorpayVerifyPayment ={
    order_id:orderId,
    payment_id:paymentId
  }
  const isVerified =await validatePaymentVerification(options,signature,config.RAZORPAY_API_KEY_SECRET)

  return isVerified;
}
