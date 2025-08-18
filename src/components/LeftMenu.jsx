import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Icons } from "../assets/icons";
import { useScreenSize } from "../contexts/ScreenSizeContext";
import { ClickAwayListener } from "@mui/material";

export default function LeftMenu({
  collapsed,
  toggleCollapsed,
  toggleHidden,
  hidden,
}) {
  const screenSize = useScreenSize();

  const showMenu = () => {
    if (window.innerWidth > 600) {
      if (!collapsed) {
        document.documentElement.style.setProperty("--menu-width", `290px`);
        toggleCollapsed(false);
      } else {
        document.documentElement.style.setProperty("--menu-width", `100px`);
        toggleCollapsed(true);
      }
      toggleHidden(false);
    } else {
      document.documentElement.style.setProperty("--menu-width", `0px`);
      toggleHidden(true);
    }
  };

  const hideMenu = () => {
    document.documentElement.style.setProperty("--menu-width", `0px`);
    toggleHidden(!hidden);
  };

  useEffect(() => {
    showMenu();
    window.addEventListener("resize", showMenu);
    return () => window.removeEventListener("resize", showMenu);
  }, []);

  return (
    <>
      {!hidden ? (
        <ClickAwayListener
          onClickAway={() => {
            if (screenSize.width <= 600 && !hidden) {
              hideMenu();
            }
          }}
        >
          <aside
            className={`left-menu element ${collapsed ? "collapsed" : ""} ${
              hidden ? "hidden" : ""
            }`}
          >
            <div className="menu-header">
              <div
                className="logo"
                onClick={() => {
                  if (screenSize.width <= 600) hideMenu();
                }}
              >
                {screenSize.width > 600 ? (
                  <>
                    {collapsed ? (
                      <Icons.Logo />
                    ) : (
                      <>
                        <Icons.Logo /> <span>App</span>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <Icons.Menu />
                  </>
                )}
              </div>
            </div>

            <nav>
              <ul>
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    <Icons.Home />
                    {!collapsed && <span>Home</span>}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/theme"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    <Icons.Appearance />
                    {!collapsed && <span>Appearance</span>}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/chat"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    <Icons.Chat />
                    {!collapsed && <span>Chat Assistant</span>}
                  </NavLink>
                </li>
              </ul>
            </nav>

            <div className="menu-footer">
              <button onClick={toggleCollapsed} className="toggle-button">
                {collapsed ? <Icons.Expand /> : <Icons.Collapse />}
              </button>
            </div>
          </aside>
        </ClickAwayListener>
      ) : (
        <aside
          className={`left-menu element ${collapsed ? "collapsed" : ""} ${
            hidden ? "hidden" : ""
          }`}
        >
          <div className="menu-header">
            <div
              className="logo"
              onClick={() => {
                if (screenSize.width <= 600) hideMenu();
              }}
            >
              {screenSize.width > 600 ? (
                <>
                  {collapsed ? (
                    <Icons.Logo />
                  ) : (
                    <>
                      <Icons.Logo /> <span>App</span>
                    </>
                  )}
                </>
              ) : (
                <>
                  <Icons.Menu />
                </>
              )}
            </div>
          </div>

          <nav>
            <ul>
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <Icons.Home />
                  {!collapsed && <span>Home</span>}
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/theme"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <Icons.Appearance />
                  {!collapsed && <span>Appearance</span>}
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/chat"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <Icons.Chat />
                  {!collapsed && <span>Chat Assistant</span>}
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="menu-footer">
            <button onClick={toggleCollapsed} className="toggle-button">
              {collapsed ? <Icons.Expand /> : <Icons.Collapse />}
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
