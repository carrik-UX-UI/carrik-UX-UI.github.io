import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { asset } from "../lib/asset";
import { AskChat } from "./AskChat";
import { Cursor } from "./Cursor";
import { Footer } from "./Footer";

export function SiteLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Cursor />
      <header>
        <div className="navbar" id="topbar">
          <Link to="/" className="logo" data-type="link">
            <img src={asset("images/Logo.svg")} alt="Logo" />
          </Link>
          <nav className="navbar-links">
            <Link to="/about">About</Link>
            <AskChat />
          </nav>
        </div>
      </header>
      <Outlet />
      <Footer />
    </>
  );
}
