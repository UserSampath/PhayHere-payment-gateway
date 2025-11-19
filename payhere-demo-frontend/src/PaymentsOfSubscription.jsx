import axios from "axios";
import { useState } from "react";

const API_BASE = "http://localhost:3001";

const PaymentsOfSubscription = () => {

  const [payments, setPayments] = useState([]);
  const [subscriptionId, setSubscriptionId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const startPayment = async () => {
    setLoading(true);
    setError(null);
    setPayments([]); 
    
    if (!subscriptionId) {
        setError("Please enter a Subscription ID.");
        setLoading(false);
        return;
    }

    try {
      const res = await axios.get(`${API_BASE}/payment/payments-of-subscription/${subscriptionId}`);
      
      const data = Array.isArray(res.data.data) ? res.data.data : [];
      setPayments(data); 
      console.log("ViewAllPayments:", data);
      
      if (data.length === 0) {
        setError("No payments found for this Subscription ID.");
      }

    } catch (err) {
      console.error("🚀 ~ startPayment ~ err:", err);
      setError("Failed to retrieve payments. Check console and API ID.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      <h4> Subscription Payments Viewer</h4>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Enter Subscription ID"
          value={subscriptionId} 
          onChange={(e) => setSubscriptionId(e.target.value)} 
          disabled={loading}
          style={{ padding: '8px', marginRight: '10px', minWidth: '300px' }}
        />
        <button onClick={startPayment} disabled={loading}>
          View Payments
        </button>
      </div>

      <hr />

  
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>🛑 {error}</p>}
      
      {!loading && payments.length > 0 && (
        <div>
          <h3>Found {payments.length} Payments:</h3>
          {payments.map((payment, index) => (
            <div 
              key={payment.payment_id || index} 
              style={{ border: '1px solid #ccc', padding: '15px', margin: '15px 0', borderRadius: '5px' }}
            >
              <h4>Transaction #{index + 1} ({payment.status})</h4>
              
              <p>
                <strong>Payment ID:</strong> {payment.payment_id}
              </p>
              <p>
                <strong>Order ID:</strong> {payment.order_id}
              </p>
              <p>
                <strong>Amount:</strong> **{payment.amount} {payment.currency}**
                (Net: {payment.amount_detail?.net || 'N/A'})
              </p>
              <p>
                <strong>Date:</strong> {new Date(payment.date).toLocaleString()}
              </p>
              <p>
                <strong>Method:</strong> {payment.payment_method?.method || 'N/A'} (Card ending: {payment.payment_method?.card_no?.slice(-4) || 'N/A'})
              </p>
              <p>
                <strong>Customer:</strong> {payment.customer?.fist_name} {payment.customer?.last_name} ({payment.customer?.email})
              </p>
              
            </div>
          ))}
        </div>
      )}
      
      {!loading && !error && payments.length === 0 && (
        <p>Enter a Subscription ID above to view its payments.</p>
      )}
    </div>
  );
};

export default PaymentsOfSubscription;