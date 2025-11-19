import axios from "axios";
const API_BASE = "http://localhost:3001";

const startPayment = async () => {
  console.log("ChargeCustomer button clicked");
  try {
    const res = await axios.post(`${API_BASE}/payment/charge`,{amount:100})
    console.log("res:", res)
    window.alert(res.data.message);
  } catch (error) {
    console.log("error:", error);
  }
};

function ChargeCustomer() {
  return <button onClick={startPayment}>ChargeCustomer</button>;
}

export default ChargeCustomer;
