import { useRazorpay, type RazorpayOrderOptions } from "react-razorpay";
import "./App.css";
import Login from "../components/login";
import { useState } from "react";
import type { Payment } from "../types/payment.types";
import Products from "../components/products";

function App() {
  const { error, isLoading, Razorpay } = useRazorpay();
  const [PaymentMessage, setPaymentMessage] = useState<string|null>(null)
 
  const [verifyResult, setVerifyResult]  = useState<Payment |null>(null)


  const handlePayment = async (productId:string) => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      "http://localhost:3000/api/v1/payments/order",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: productId,
        }),
      },
    );
    const data = await response.json();
    const { order,product } = data;
    console.log(order,product);
    const options: RazorpayOrderOptions = {
      key: "rzp_test_UGaZuORk6koPiG",
      amount: order.amount, // Amount in paise
      currency: order.currency,
      name: "Test Company",
      description: "Test Transaction",
      order_id: order.id, // Generate order_id on server

      handler: async (response) => {
        console.log(response);
        const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
          response;

        const verifyResponse = await fetch(
          "http://localhost:3000/api/v1/payments/verify",
          {
            method: "POST",
            headers:{
              "Content-Type":"application/json",
              Authorization:`Bearer ${token}`
            },
            body: JSON.stringify({
              orderId: razorpay_order_id,
              paymentId: razorpay_payment_id,
              signature: razorpay_signature,
            }),
          },
        );

        const verifyData = await verifyResponse.json();
        if(verifyData)
        {
          setPaymentMessage(`${verifyData.message} ( ${product.name})`)
        }
        setVerifyResult(verifyData)
        console.log(verifyData) // .paymentDetail
      },
      prefill: {
        name: "John Doe",
        email: "john.doe@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#F37254",
      },
    };

    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();
  };

  return (
    <div>
      <Login />
      <Products onPayment={handlePayment}/>

      <h1>Payment Page</h1>
      {isLoading && <p>Loading Razorpay...</p>}
      {error && <p>Error loading Razorpay: {error}</p>}
      {verifyResult && <p></p>}
      
      {/* <button onClick={handlePayment} disabled={isLoading}>
        Pay Now
      </button> */}
      {PaymentMessage &&  <h3 style={{color:"red"}}>{PaymentMessage}!!</h3>}
    </div>
  );
}

export default App;
