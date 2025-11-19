import axios from "axios";
import React, { useRef } from "react";
const API_BASE = "http://localhost:3001";
const PayHereForm = ({amount}) => {
  const formRef = useRef(null);


  const getHashFromBackend = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/payment/generate-hash`, {
        orderId: 111,
        amount: amount,
        currency: "LKR",
      });
      const data = res.data;
      console.log("hash:", data.hash);
      if (!data.hash) throw new Error("Failed to get hash from backend");
      formRef.current.hash.value = data.hash;
       formRef.current.submit();
    } catch (error) {
      console.log("error:", error);
    }
  };

  return (
    <>
      <form
        ref={formRef}
        method="post"
        action="https://sandbox.payhere.lk/pay/preapprove"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "300px",
        }}
         onSubmit={(e)=>getHashFromBackend(e)}
      >

          <input name="merchant_id" type="hidden" defaultValue="1232769" />



          <input
            type="hidden"
            name="return_url"
            defaultValue="http://localhost:3000/return"
          />



          <input
            type="hidden"
            name="cancel_url"
            defaultValue="http://localhost:3000/cancel"
          />



          <input
            type="hidden"
            name="notify_url"
            defaultValue="https://calyptrate-katheleen-imparipinnate.ngrok-free.dev/payment/notify"
          />
 

        <label>
          Order ID
          <input name="order_id" defaultValue="111" />
        </label>

        <label>
          Item Name
          <input name="items" defaultValue="MyTaxi Hires" />
        </label>

        <label>
          Currency
          <input name="currency" defaultValue="LKR" />
        </label>

        <label>
          Amount
          <input name="amount" defaultValue={amount} />
        </label>

        <label>
          First Name
          <input name="first_name" defaultValue="Saman" />
        </label>

        <label>
          Last Name
          <input name="last_name" defaultValue="Perera" />
        </label>

        <label>
          Email
          <input name="email" defaultValue="samanp@gmail.com" />
        </label>

        <label>
          Phone Number
          <input name="phone" defaultValue="0771234567" />
        </label>

        <label>
          Address
          <input name="address" defaultValue="No.1, Galle Road" />
        </label>

        <label>
          City
          <input name="city" defaultValue="Colombo" />
        </label>

        <label>
          Country
          <input name="country" defaultValue="Sri Lanka" />
        </label>
          <input name="hash" type="hidden" defaultValue="" />
        <button type="submit">Preapprove</button>
      </form>
    </>
  );
};

export default PayHereForm;
