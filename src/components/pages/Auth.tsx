import React, { useEffect, useState } from "react";
import FormInput from "../molecules/FormInput";
import { Button } from "../atoms/Button";
import Form from "../molecules/Form";
import { useDispatch, useSelector } from "react-redux";
import { users, userSignUp } from "../../store/UsersSlice";
import { Link, useNavigate, useSearchParams } from "react-router";
import type { AuthType } from "../../types/sharedTypes";
import { isValidUser } from "../../store/AuthSlice";
import type { RootState, AppDispatch } from "../../store/store";
type ErrorType = Record<string, string>;

const Auth = () => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<ErrorType>({});
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    users: onBoardedUsers,
    isPending,
    error: userError,
    isSuccess,
  } = useSelector((state: RootState) => state.users);
  const {
    isAuthenticated,
    isPending: authPending,
    error: authError,
    user: loggedInUser,
  } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isAuthenticated) {
      timer = setTimeout(() => {
        navigate("/");
      }, 2000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isAuthenticated, navigate]);

  console.log(
    userError,
    isSuccess,
    isPending,
    onBoardedUsers,
    authError,
    loggedInUser,
  );

  let authMode: AuthType;
  if (searchParams.get("mode") === "signup") {
    authMode = "signup";
  } else {
    authMode = "login";
  }
  const dispatch = useDispatch<AppDispatch>();

  const reset = () => {
    setName("");
    setUsername("");
    setPassword("");
  };

  useEffect(() => {
    if (isSuccess) {
      reset();
    }

    if (authMode === "login" && isSuccess) {
      dispatch(users({ type: "resetSuccess" }));
    }
  }, [isSuccess, authMode]);

  const submitHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (username.trim() === "") {
      setError((prev) => ({ ...prev, ["username"]: "Username is required" }));
    }
    if (password.trim() === "") {
      setError((prev) => ({ ...prev, ["password"]: "Password is required" }));
    }

    if (authMode === "signup" && name.trim() === "") {
      setError((prev) => ({ ...prev, ["name"]: "Name is required" }));
    }
    if (username.trim() !== "" && password.trim() !== "") {
      setError({});
      if (authMode === "login") {
        dispatch(isValidUser({ username, password }));
      } else {
        dispatch(userSignUp({ name, username, password }));
      }
    }
  };

  return (
    <div className="flex flex-col gap-2 p-2 w-1/2 m-auto justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="border rounded-lg shadow-lg px-6 py-8 border-gray-800">
        <h1 className="text-capitalize text-2xl font-extrabold bg-linear-to-r from-[#FFFFFF] to-[#81ECFF] bg-clip-text text-transparent mb-2">
          Welcome to Feed
        </h1>
        <Form submitHandler={submitHandler}>
          {authMode === "login"
            ? "Login to your account"
            : "Create a new account"}
          {authMode === "signup" ? (
            <FormInput
              id="Name"
              htmlFor="Name"
              label="Name"
              placeholder="Enter your Name"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setName(e.target.value)
              }
            />
          ) : null}
          {error.name && <p className="text-red-500">{error.name}</p>}
          <FormInput
            id="username"
            htmlFor="username"
            label="Username"
            placeholder="Enter your username"
            value={username}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setUsername(e.target.value)
            }
          />
          {error.username && <p className="text-red-500">{error.username}</p>}
          <FormInput
            id="password"
            htmlFor="password"
            label="Password"
            placeholder="Enter your password"
            type="password"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(e.target.value)
            }
          />
          {error.password && <p className="text-red-500">{error.password}</p>}
          <Button
            type="submit"
            disabled={authPending || isPending}
            isLoading={authPending || isPending}
            text={authMode === "login" ? "Login" : "Sign Up"}
          />
        </Form>
        {userError && <p className="text-red-500 mt-2">{userError}</p>}
        {isSuccess && authMode === "signup" ? (
          <p className="text-green-500 mt-2">
            Account created successfully! Please login.
          </p>
        ) : null}
        {authError && <p className="text-red-500 mt-2">{authError}</p>}
        {loggedInUser && (
          <p className="text-green-500 mt-2">
            Welcome, {loggedInUser}!, Redirecting to Home
          </p>
        )}
        <p className="text-sm mt-4">
          {authMode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <Link
            to={authMode === "login" ? "/auth?mode=signup" : "/auth?mode=login"}
            className="text-blue-500"
          >
            {authMode === "login" ? "Sign up" : "Login"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Auth;
