import {useState } from "react";
import PayHereButton from "./PayHereButton";
import PayHereForm from "./PayHereForm";
import ChargeCustomer from "./ChargeCustomer";
import RetrievePaymentData from "./RetrievePaymentData";
import Subscriptions from "./Subscriptions";
import RefundPayment from "./RefundPayment";

function App() {
  const [orderId] = useState("ORD1234");
  const [amount, setAmount] = useState(100);

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>PayHere test</h1>
      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <p>Order ID: {orderId}</p>
      <div
        style={{
          marginTop: "20px",
          flexDirection: "column",
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <div style={{ fontWeight: "bold" }}>CHECKOUT</div>
        <PayHereButton orderId={orderId} amount={amount} text="checkout" />
        <br />

        <div style={{ fontWeight: "bold" }}>RECURRING PAYMENT</div>
        <PayHereButton
          orderId={orderId}
          amount={amount}
          additionalData={{
            recurrence: "1 Month",
            duration: "1 Year",
          }}
          text="Recurring"
        />
        <br />
        <div style={{ fontWeight: "bold" }}>PREAPPROVE PAYMENT</div>
        <PayHereForm amount={amount} />
        <br />

        <div style={{ fontWeight: "bold" }}>AUTOMATED CHARGING</div>
        <ChargeCustomer />
        <br />

        <div style={{ fontWeight: "bold" }}>RETRIEVE PAYMENT DETAILS</div>
        <RetrievePaymentData orderId={orderId} />
        <br />

        <div style={{ fontWeight: "bold" }}>SUBSCRIPTION</div>
        <Subscriptions />
        <br />

        <div style={{ fontWeight: "bold" }}>REFUND THE PAYMENT</div>
        <RefundPayment />
        <br />
      </div>
    </div>
  );
}

export default App;
