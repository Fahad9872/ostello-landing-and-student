import React from "react";
import { cashfree } from "./utils";

const CashFree = () => {
 
  const handlePayment = () => {
    let checkoutOptions = {
      paymentSessionId:
        "session__agEA1zGwGE4svmI30AVj4XTxaGKkn0UKGBjDPqusvMDPaEwykLGxZykJ0j8H_rEWQ14sSqdiIJma6JKPSJbwrPza1qH3Hdd2k4wOVel-jt9",
      returnUrl:
        "https://test.cashfree.com/pgappsdemos/v3success.php?myorder={order_id}",
    };
    cashfree.checkout(checkoutOptions).then(function (result) {
      if (result.error) {
        alert(result.error.message);
      }
      if (result.redirect) {
        console.log("Redirection");
      }
    });
  };
  return (
    <div>
      <div
        onClick={() => {
          handlePayment();
        }}
      >
        Payment
      </div>
    </div>
  );
};

export default CashFree;
