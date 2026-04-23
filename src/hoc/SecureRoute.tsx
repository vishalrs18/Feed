import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import type { RootState } from "../store/store";

export const secureRoute = (Page: React.ComponentType) => {
  return (props: Record<string, unknown>) => {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);
    const navigate = useNavigate();
    const path = useLocation().pathname;
    useEffect(() => {
      if (!isAuthenticated) {
        if (path !== "/auth") navigate("/auth");
      }
    }, [isAuthenticated, navigate, path]);

    if (!isAuthenticated) {
      return null;
    }
    return <Page {...props} />;
  };
};
