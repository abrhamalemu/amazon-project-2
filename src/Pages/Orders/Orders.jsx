import React, { useContext, useEffect, useState } from "react";
import LayOut from "../../componant/LayOut/LayOut";
import { DataContext } from "../../componant/DataProvider/DataPovider";
import { db } from "../../Utility/fireBase";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";

import classes from "./Orders.module.css";
import ProductCard from "../../componant/Product/ProductCard";

const Orders = () => {
  const [{ user }] = useContext(DataContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // ✅ only fetch orders if user is logged in
    if (user?.uid) {
      const userOrdersRef = collection(db, "users", user.uid, "orders");
      const ordersQuery = query(userOrdersRef, orderBy("created", "desc"));

      const unsubscribe = onSnapshot(ordersQuery, (snapshot) => {
        setOrders(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            data: doc.data(),
          }))
        );
      });

      // cleanup listener when component unmounts
      return () => unsubscribe();
    } else {
      setOrders([]); // clear orders if no user
    }
  }, [user]);

  return (
    <LayOut>
      <section className={classes.container}>
        <div className={classes.orders_container}>
          <h2>Your Orders</h2>

          {orders.length === 0 ? (
            <div style={{ padding: "20px" }}>
              You don’t have any orders yet.
            </div>
          ) : (
            orders.map((eachOrder) => (
              <div key={eachOrder.id} className={classes.order_item}>
                <hr />
                <p>
                  <strong>Order ID:</strong> {eachOrder.id}
                </p>

                {eachOrder.data?.basket?.map((item) => (
                  <ProductCard key={item.id} flex={true} product={item} />
                ))}

                <p>
                  <strong>Amount:</strong> $
                  {(eachOrder.data.amount / 100).toFixed(2)}
                </p>
                <p>
                  <strong>Placed on:</strong>{" "}
                  {new Date(eachOrder.data.created * 1000).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </LayOut>
  );
};

export default Orders;
