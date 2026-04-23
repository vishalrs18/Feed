import React from "react";
import { Link, useLocation, useNavigate } from "react-router";
import type { RootState } from "../../store/store";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../atoms/Button";

const Header = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const path = useLocation().pathname;
  const navigate = useNavigate();
  const isActive = (linkPath: string) => {
    return path === linkPath ? "text-blue-500" : "";
  };
  const dispatch = useDispatch();

  const LogoutHandler = () => {
    dispatch({ type: "auth/logout" });
    navigate("/auth");
  };

  const getPathByValidation = (linkPath: string) => {
    if (isAuthenticated) {
      return linkPath;
    } else {
      return "/auth";
    }
  };
  return (
    <div className="flex gap-1 justify-between p-2 m-2 items-center">
      <h1 className="text-3xl font-bold">Feed App</h1>
      <nav>
        <ul className="flex gap-4">
          <li>
            <Link to={getPathByValidation("/")} className={isActive("/")}>
              Home
            </Link>
          </li>
          <li>
            <Link
              to={getPathByValidation("/profile")}
              className={isActive("/profile")}
            >
              Profile
            </Link>
          </li>
          <li>
            <Link
              to={getPathByValidation("/about")}
              className={isActive("/about")}
            >
              About
            </Link>
          </li>
        </ul>
      </nav>
      <div>
        {isAuthenticated ? (
          <Button text="Logout" onClick={LogoutHandler} />
        ) : (
          <Link to="/auth">Login/Signup</Link>
        )}
      </div>
    </div>
  );
};

export default Header;
