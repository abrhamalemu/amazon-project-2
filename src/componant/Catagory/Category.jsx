import React from "react";
import { categoryInfos } from "./catagoyFullInfos";
import CategoryCard from "./CategoryCard";
import classes from "./Catagory.module.css";

function Category() {
  return (
    <section className={classes.Category_container}>
      {categoryInfos.map((infos, index) => {
        return <CategoryCard key={index} data={infos} />;
      })}
    </section>
  );
}
export default Category;
