import axios from "axios";
import React from "react";
const API_BASE = "http://localhost:3001";

const RefundPayment = () => {
  const [paymentId, setPaymentId] = React.useState("");

  const refundPayment = async () => {
    console.log("Retrieve Payments button clicked");

    try {
      const res = await axios.put(`${API_BASE}/payment/refund`, {
        paymentId,
      });

      console.log("res:", res.data.data);
    } catch (err) {
      console.error("error:", err);
    }
  };
  return (
    <>
      <input
        type="text"
        placeholder="Enter Order ID to Refund"
        onChange={(e) => setPaymentId(e.target.value)}
        value={paymentId}
      />
      <button onClick={refundPayment}>Refund Payment</button>
    </>
  );
};

export default RefundPayment;
