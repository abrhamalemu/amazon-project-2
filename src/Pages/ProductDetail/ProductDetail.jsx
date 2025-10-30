import React, { useEffect, useState } from "react";
import LayOut from "../../componant/LayOut/LayOut";
import { useParams } from "react-router-dom";
import axios from "axios";
import { productUrl } from "../../API/endPoint";
import ProductCard from "../../componant/Product/ProductCard";

import Loader from "../../componant/Loader/loader";

function ProductDetail() {
  const { productId } = useParams();
  const [isLoading, setisLoading] = useState(false);
  const [product, setProduct] = useState({});
  useEffect(() => {
    setisLoading(true);
    axios
      .get(`${productUrl}/products/${productId}`)
      .then((res) => {
        setProduct(res.data);
        setisLoading(false);
      })
      .catch((err) => {
        console.log(err.data);
        setisLoading(false);
      });
  }, []);
  return (
    <LayOut>
      {isLoading ? (
        <Loader />
      ) : (
        <ProductCard
          product={product}
          flex={true}
          renderDesc={true}
          renderAdd={true}
        />
      )}
    </LayOut>
  );
}

export default ProductDetail;
