import React from "react";
import { secureRoute } from "../../hoc/SecureRoute";

const Profile = () => {
  return <div>Profile</div>;
};

export default secureRoute(Profile);
