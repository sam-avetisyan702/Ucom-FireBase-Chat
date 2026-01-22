import "./HomeHeader.css";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

function GlobalHeader() {
  const location = useLocation();
  const isDarkPage = location.pathname === "/fiveg";

  useEffect(() => {
    if (isDarkPage) {
      document.body.style.backgroundColor = "black";
    } else {
      document.body.style.backgroundColor = "white";
    }

    return () => {
      document.body.style.backgroundColor = "white";
    };
  }, [isDarkPage]);

  return (
    <>
    </>
  );
}

export default GlobalHeader;
