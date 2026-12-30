import { paymentModel } from "../models/payment.schema.js";
import type {
  paymentData,
  PaymentInput,
} from "../types/payment/payment.types.js";

export const createPayment = async (
  paymentData: PaymentInput,
): Promise<paymentData> => {
  const createdPayment = await paymentModel.create(paymentData);

  return createdPayment;
};

export const makeStatusPaid = async (
  orderId: string,
  paymentId: string,
  signature: string,
): Promise<paymentData | null> => {
  const payment = await paymentModel.findOneAndUpdate(
    {
      orderId: orderId,
    },
    {
      status:"paid",
      paymentId:paymentId,
      signature:signature
    },
    {
      new:true
    }
  );

  return payment;
};

export const makeStatusFailed = async (
  orderId: string,
  paymentId: string,
  signature: string,
): Promise<paymentData | null> => {
  const payment = await paymentModel.findOneAndUpdate(
    {
      orderId: orderId,
    },
    {
      status:"failed",
      paymentId:paymentId,
      signature:signature
    },
    {
      new:true
    }
  );

  return payment;
};
