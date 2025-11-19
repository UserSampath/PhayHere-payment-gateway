import axios from "axios";
import React, { useState } from "react";

const API_BASE = "http://localhost:3001";

const ViewAllSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);

  const startPayment = async () => {
    try {
      const res = await axios.get(`${API_BASE}/payment/subscriptions`);
      setSubscriptions(res.data.data); 
      console.log("ViewAllSubscriptions:", res.data.data);
    } catch (err) {
      console.log("🚀 ~ startPayment ~ err:", err);
    }
  };

  return (
    <div>
      <button onClick={startPayment}>View All Subscriptions</button>

      {/* Display subscriptions */}
      <div style={{ marginTop: "20px" }}>
        {subscriptions.length > 0 &&
          subscriptions.map((sub, index) => (
            <div
              key={index}
              style={{
                marginBottom: "15px",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "8px",
              }}
            >
              <p>
                <strong>Amount:</strong> {sub.amount}
              </p>
              <p>
                <strong>recurring:</strong> {sub.recurring}
              </p>
              <p>
                <strong>status :</strong> {sub.status}
              </p>
              <p>
                <strong>subscription_id:</strong> {sub.subscription_id}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ViewAllSubscriptions;
