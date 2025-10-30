import React from "react";
import { IoMdMenu } from "react-icons/io";
import classes from "./Header.module.css";
const LowerHeader = () => {
  return (
    <div className={classes.lower_container}>
      <ul>
        <li>
          <IoMdMenu />
          <p>All</p>
        </li>
        <li>Today's Deals</li>
        <li>Gift Card</li>
        <li>Registry</li>
        <li>customer Service</li>
        <li>sell</li>
      </ul>
    </div>
  );
};

export default LowerHeader;
