import axios from "axios";
import { useState } from "react";

const API_BASE = "http://localhost:3001";

const RetrievePaymentData = ({orderId}) => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const startPayment = async () => {
    console.log("Retrieve Payments button clicked");
    setLoading(true); 
    setError(null);  
    
    try {
      const res = await axios.post(`${API_BASE}/payment/retrieve`, {
        orderId
      });
      
      console.log("🚀 ~ startPayment ~ res:", res.data.data);
      

      setPayments(res.data.data); 

    } catch (err) {
      console.error("🚀 ~ startPayment ~ error:", err);
      setError("Failed to retrieve payment data. Check console for details.");
      setPayments([]); 
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div>
      <button onClick={startPayment} disabled={loading}>
        {loading ? "Retrieving..." : "Retrieve Payments"}
      </button>

  
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {loading && <p>Loading payment data...</p>}
      
     
      {payments.length > 0 && (
        <div style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
          <h2>Payment Records:</h2><div style={{display:"flex"}}>

          {payments.map((payment, index) => (
            <div key={index} style={{ border: '1px solid #eee', padding: '10px', margin: '10px 0' }}>
              <p><strong>Record #{index + 1}</strong></p>
              <p><strong>Order ID:</strong> {payment.order_id || 'N/A'}</p>
              <p><strong>Amount:</strong> {payment.amount} {payment.currency}</p>
              <p><strong>Status:</strong> {payment.status || 'N/A'}</p>
              <details style={{ marginTop: '5px' }}>
                <summary>View Raw Data</summary>
                <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                  {JSON.stringify(payment, null, 2)}
                </pre>
              </details>
            </div>
          ))}
          </div>
        </div>
      )}
      
 
      {!loading && !error && payments.length === 0 && (
        <p style={{ marginTop: '20px' }}>Click the button to retrieve payment data.</p>
      )}
    </div>
  );
};

export default RetrievePaymentData;