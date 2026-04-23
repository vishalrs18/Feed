import React from "react";
import { secureRoute } from "../../hoc/SecureRoute";

const About = () => {
  return <div>About</div>;
};

export default secureRoute(About);
