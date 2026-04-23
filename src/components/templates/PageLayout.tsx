import React from "react";
import Header from "../organisms/Header";
import { Outlet } from "react-router";

const PageLayout = () => {
  return (
    <div>
      <Header />
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default PageLayout;
