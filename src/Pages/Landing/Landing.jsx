import React from "react";
import LayOut from "../../componant/LayOut/LayOut";
import Category from "../../componant/Catagory/Category";
import Product from "../../componant/Product/Product";
import Carousel from "../../componant/Carsoules/CarouselEffect";

function Landing() {
  return (
    <LayOut>
      <Carousel />
      <Category />
      <Product />
    </LayOut>
  );
}

export default Landing;
