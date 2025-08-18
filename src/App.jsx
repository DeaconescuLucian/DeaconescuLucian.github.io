import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ThemeSettings from "./pages/ThemeSettings";
import LeftMenu from "./components/LeftMenu";
import TopBar from "./components/TopBar";
import ChatAssistant from "./components/AIAssistant";
import { ScreenSizeProvider } from "./contexts/ScreenSizeContext";

function App() {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [menuHidden, setMenuHidden] = useState(window.innerWidth <= 600);

  useEffect(() => {
    const setAppHeight = () => {
      document.documentElement.style.setProperty(
        "--app-height",
        `${window.innerHeight}px`
      );
    };

    setAppHeight();
    window.addEventListener("resize", setAppHeight);
    return () => window.removeEventListener("resize", setAppHeight);
  }, []);

  return (
    <ScreenSizeProvider>
      <ThemeProvider>
        <div className="app-container">
          <LeftMenu
            collapsed={menuCollapsed}
            toggleCollapsed={() => {
              if (!menuCollapsed) {
                document.documentElement.style.setProperty(
                  "--menu-width",
                  `100px`
                );
              } else {
                document.documentElement.style.setProperty(
                  "--menu-width",
                  `290px`
                );
              }
              setMenuCollapsed(!menuCollapsed);
            }}
            toggleHidden={(value) => setMenuHidden(value)}
            hidden={menuHidden}
          />

          <TopBar
            menuHidden={menuHidden}
            toggleHidden={(value) => setMenuHidden(value)}
            menuCollapsed={menuCollapsed}
          />
          <div
            className="main-content"
            style={
              menuHidden || window.innerWidth > 600
                ? {
                    left: "var(--menu-width)",
                    width: "calc(100vw - var(--menu-width))",
                  }
                : {
                    left: "0px",
                    width: "100vw"
                  }
            }
          >
            {" "}
            <div className="content-area">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/theme" element={<ThemeSettings />} />
                <Route path="/chat" element={<ChatAssistant />} />
                {/* <Route path="/population" element={<PopulationSimulation />} /> */}
              </Routes>
            </div>
          </div>
        </div>
      </ThemeProvider>
    </ScreenSizeProvider>
  );
}

export default App;
