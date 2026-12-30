export type Payment = {
    _id: string;
    user: string;
    product: string;
    orderId: string;
    paymentId?: string;
    signature?: string;
    status: "created" | "paid" | "failed";
    amount: string;
    currency: string;
    createdAt: string;
    updatedAt: string;
};