import React, { useEffect } from "react";
import { Icons } from "../assets/icons";

export default function TopBar({ menuHidden, toggleHidden, menuCollapsed }) {
  const showMenu = () => {
    if (!menuCollapsed) {
      document.documentElement.style.setProperty("--menu-width", `290px`);
    } else {
      document.documentElement.style.setProperty("--menu-width", `100px`);
    }
    toggleHidden(!menuHidden);
  };

  return (
    <header
      className="top-bar element"
      style={
        menuHidden || window.innerWidth > 600
          ? {
              left: "var(--menu-width)",
              width: "calc(100vw - var(--menu-width) - 40px)",
            }
          : {
              left: "0px",
              width: "calc(100vw - 40px)",
            }
      }
    >
      {menuHidden && (
        <div
          className="menu-button"
          onClick={() => {
            showMenu();
          }}
        >
          <Icons.Menu />
        </div>
      )}
      <div className="actions">
        <Icons.Notification />
        <Icons.Settings />
        <div className="user-avatar element">
          <span>U</span>
        </div>
      </div>
    </header>
  );
}
