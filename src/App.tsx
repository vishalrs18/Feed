import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./components/pages/Home";
import Profile from "./components/pages/Profile";
import Auth from "./components/pages/Auth";
import PageNotFound from "./components/pages/PageNotFound";
import PageLayout from "./components/templates/PageLayout";
import About from "./components/pages/About";

function AppwithRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppwithRoutes;
