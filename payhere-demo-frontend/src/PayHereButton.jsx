import React, { useEffect } from "react";
import axios from 'axios';
const API_BASE = "http://localhost:3001";

export default function PayHereButton({text, orderId, amount, additionalData = {} }) {
  useEffect(() => {
    if (!window.payhere) {
      const script = document.createElement("script");
      script.src = "https://www.payhere.lk/lib/payhere.js";
      script.async = true;
      script.onload = () => console.log("PayHere SDK loaded");
      document.body.appendChild(script);
    }
  }, []);

  const startPayment = async () => {
    try {
      if (!window.payhere) {
        throw new Error("PayHere SDK not loaded yet");
      }
      const res=await axios.post(`${API_BASE}/payment/generate-hash`,{
        orderId: orderId,
        amount: amount,
        currency: "LKR",
      });
      const data = res.data;
      if (!data.hash) throw new Error("Failed to get hash from backend");

      
      const payment = {
        sandbox: true,
        merchant_id: data.merchantId,
        return_url: "http://localhost:3000/success",
        cancel_url: "http://localhost:3000/cancel",
        notify_url: "https://calyptrate-katheleen-imparipinnate.ngrok-free.dev/payment/notify",
        order_id: orderId,
        items: "Test Item",
        amount: amount,
        currency: "LKR",
        hash: data.hash,
        first_name: "Nalaka",
        last_name: "Sampath",
        email: "nalaka@example.com",
        phone: "0771234567",
        address: "No.1, Galle Road",
        city: "Colombo",
        country: "Sri Lanka",
      };

      const paymentData={...payment,...additionalData};

      window.payhere.onCompleted = () => {
        console.log("Payment completed:", orderId);
      };

      window.payhere.onDismissed = () => {
        console.log("Payment dismissed");
      };

      window.payhere.onError = (error) => {
        console.log("Error:", error);
      };

      window.payhere.startPayment(paymentData);
    } catch (err) {
      console.error("Payment init error:", err);
    }
  };

  return <button onClick={startPayment}>{text}</button>;
}
