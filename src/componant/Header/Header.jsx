import React, { useContext } from "react";
import { SlLocationPin } from "react-icons/sl";
import { FaSearch } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import classes from "./Header.module.css";
import LowerHeader from "./LowerHeader";
import { Link } from "react-router-dom";
import { DataContext } from "../DataProvider/DataPovider";
import { auth } from "../../Utility/fireBase";

const Header = () => {
  const [{ basket, user }, dispatch] = useContext(DataContext);
  // console.log(basket.length);
  const totalItem = basket?.reduce((amount, item) => {
    return item.amount + amount;
  }, 0);
  return (
    <section className={classes.fixed}>
      <section>
        <div className={classes.header_container}>
          {/* {logo} */}
          <div className={classes.logo_container}>
            <Link to="/">
              <img
                src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
                alt="amazon logo"
              />
            </Link>
            <div className={classes.delivery}>
              {/* delivery */}
              <span>
                <SlLocationPin />
              </span>
              <div>
                <p>Delivery to</p>
                <span>Ethipia</span>
              </div>
            </div>
          </div>

          <div className={classes.search}>
            {/* search */}

            <select name="" id="">
              <option value="">All</option>
            </select>
            <input type="text" name="" id="" placeholder="search product" />
            <FaSearch size={25} />
          </div>
          {/* right side link */}

          <div className={classes.order_container}>
            <Link to="/" className={classes.language}>
              <img
                src="https://www.shutterstock.com/shutterstock/photos/2479064985/display_1500/stock-vector-american-flag-usa-design-united-states-flag-rendered-usa-flag-the-usa-national-flag-2479064985.jpg"
                alt=""
              />
              <select name="" id="">
                <option value="">EN</option>
              </select>
            </Link>

            {/* three componants */}
            <Link to={!user && "/auth"}>
              <div>
                {user ? (
                  <>
                    <p>Hello {user?.email?.split("@")[0]}</p>
                    <span onClick={() => auth.signOut}> sign Out </span>
                  </>
                ) : (
                  <>
                    <p>Hello, Sign In</p>
                    <span>Account & Lists</span>
                  </>
                )}
              </div>
            </Link>
            {/* orders */}
            <Link to="/order">
              <p>returns</p>
              <span> & Orders</span>
            </Link>
            {/* cart */}

            <Link to="/cart" className={classes.cart}>
              <IoCartOutline size={25} />
              {/* <span>{basket.length}</span> */}
              <span>{totalItem}</span>
            </Link>
          </div>
        </div>
        <LowerHeader />
      </section>
    </section>
  );
};

export default Header;
