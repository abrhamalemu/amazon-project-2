import React, { useContext, useEffect } from "react";

import Routing from "./Router.jsx";
import { DataContext } from "./componant/DataProvider/DataPovider.jsx";
import { auth } from "./Utility/fireBase.js";
import { Type } from "./Utility/actionType.js";

const App = () => {
  // const [{ user }, dispatch] = useContext(DataContext);
  // useEffect(() => {
  //   auth.onAuthStateChanged((authUser) => {
  //     if (authUser) {
  //       dispatch({
  //         type: Type.SET_USER,
  //         user: authUser,
  //       });
  //     } else {
  //       dispatch({
  //         type: Type.SET_USER,
  //         user: null,
  //       });
  //     }
  //   });
  // });
  return (
    <>
      <Routing />
    </>
  );
};

export default App;
