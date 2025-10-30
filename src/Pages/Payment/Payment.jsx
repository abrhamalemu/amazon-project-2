import React, { useContext, useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { RiArrowDropDownLine } from "react-icons/ri";
import LayOut from "../../componant/LayOut/LayOut";
import classes from "./Payment.module.css";
import { DataContext } from "../../componant/DataProvider/DataPovider";
import ProductCard from "../../componant/Product/ProductCard";
import CurrencyFormat from "../../componant/CurrencyFormat/CurrencyFormat";
import { axiosInstance } from "../../API/axios";
import { db } from "../../Utility/fireBase";
import { doc, setDoc, collection } from "firebase/firestore";
import { Type } from "../../Utility/actionType"; // ✅ make sure this file exports your action types

function Payment() {
  const [{ user, basket }, dispatch] = useContext(DataContext);
  const [cardError, setCardError] = useState("");
  const [processing, setProcessing] = useState(false);
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const totalItem = basket?.reduce((amount, item) => amount + item.amount, 0);
  const total = basket?.reduce(
    (amount, item) => amount + item.price * (item.amount || 1),
    0
  );

  const handleChange = (e) => {
    setCardError(e?.error?.message || "");
  };

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;
    if (!user) {
      setCardError("Please sign in to complete payment.");
      return;
    }

    try {
      setProcessing(true);

      // 1️⃣ Request client secret from backend
      const { data } = await axiosInstance.post(
        `/payment/create?total=${Math.round(total * 100)}`
      );

      const clientSecret = data?.clientSecret;
      if (!clientSecret) throw new Error("Missing client secret from backend");

      // 2️⃣ Confirm card payment (latest Stripe API)
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        throw new Error(result.error.message);
      }

      const paymentIntent = result.paymentIntent;

      // 3️⃣ Save order in Firestore (v9 syntax)
      await setDoc(
        doc(collection(db, "users", user.uid, "orders"), paymentIntent.id),
        {
          basket,
          amount: paymentIntent.amount,
          created: paymentIntent.created,
        }
      );

      // 4️⃣ Empty basket
      dispatch({ type: Type.EMPTY_BASKET });

      // 5️⃣ Navigate to order confirmation page
      navigate("/order", {
        state: { message: "You have successfully placed an order!" },
      });
    } catch (error) {
      console.error("Payment failed:", error);
      setCardError(error.message || "Something went wrong during payment.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <LayOut>
      <div className={classes.payment_header}>Checkout ({totalItem}) items</div>

      <section className={classes.payment}>
        {/* Address Section */}
        <div className={classes.flex}>
          <h3>Delivery Address</h3>
          <div>
            <div>{user?.email}</div>
            <div>123 React Lane</div>
            <div>Chicago, IL</div>
          </div>
        </div>
        <hr />

        {/* Review Items */}
        <div className={classes.flex}>
          <h3>Review items and delivery</h3>
          <div>
            {basket?.map((item) => (
              <ProductCard key={item.id} product={item} flex={true} />
            ))}
          </div>
        </div>
        <hr />

        {/* Card Payment Form */}
        <div className={classes.flex}>
          <h3>Payment Methods</h3>
          <div className={classes.payment_card_container}>
            <div className={classes.payment_details}>
              <form onSubmit={handlePayment}>
                {cardError && (
                  <small style={{ color: "red" }}>{cardError}</small>
                )}

                <CardElement onChange={handleChange} />

                <div className={classes.payment_price}>
                  <div>
                    <span style={{ display: "flex", gap: "10px" }}>
                      <p>Total Order |</p>
                      <CurrencyFormat amount={total} />
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={processing || !stripe || !elements}
                  >
                    {processing ? (
                      <div className={classes.loading}>
                        <RiArrowDropDownLine color="gray" size={12} />
                        <p>Please Wait...</p>
                      </div>
                    ) : (
                      "Pay Now"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </LayOut>
  );
}

export default Payment;
