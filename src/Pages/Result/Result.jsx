import React, { useEffect, useState } from "react";
import LayOut from "../../componant/LayOut/LayOut";
import { useParams } from "react-router-dom";
import axios from "axios";
import { productUrl } from "../../API/endPoint";
import ProductCard from "../../componant/Product/ProductCard";
import classes from "./Result.module.css";
import Loader from "../../componant/Loader/loader";

function Result() {
  const [result, setResult] = useState([]);
  const { catagoyCategory } = useParams();
  const [isLoading, setisLoading] = useState(false);
  useEffect(() => {
    axios
      .get(`${productUrl}/products/category/${catagoyCategory}`)
      .then((res) => {
        setResult(res.data);
        console.log(res.data);
        setisLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setisLoading(false);
      });
  }, []);

  console.log(catagoyCategory);
  return (
    <LayOut>
      <section>
        <h1 style={{ padding: "38px" }}>Results</h1>
        <p style={{ padding: "30px" }}>Category/{catagoyCategory}</p>
        <hr />
        {isLoading ? (
          <Loader />
        ) : (
          <div className={classes.products_container}>
            {result?.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                renderDesc={false}
                renderAdd={true}
              />
              // Added return with parentheses
            ))}
          </div>
        )}
      </section>
    </LayOut>
  );
}

export default Result;
