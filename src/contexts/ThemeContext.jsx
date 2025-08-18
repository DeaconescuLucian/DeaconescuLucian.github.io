import { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

const DEFAULT_THEMES = [
  { name: 'Emerald', value: '0, 255, 191' },
  { name: 'Ruby', value: '255, 0, 87' },
  { name: 'Sapphire', value: '0, 119, 255' },
  { name: 'Silver', value: '192, 192, 192' },
  { name: 'Jade', value: '0, 255, 135' },
  { name: 'Amethyst', value: '183, 0, 255' },
  { name: 'Topaz', value: '255, 138, 96' },
  { name: 'Aqua', value: '0, 255, 251' },
  { name: 'Lilac', value: '200, 117, 255' }
];

const DEFAULT_BGS = [
  { name: 'Light', value: 'radial-gradient(circle, #dee, #fff, #ddd, #eff)', fontColor: '#444' },
  { name: 'Dim', value: 'radial-gradient(circle, #bbb, #ddd, #999, #ccc)', fontColor: '#fff' },
  { name: 'Dark', value: 'radial-gradient(circle, #222, #333, #111, #444)', fontColor: '#fff' },
];

export const ThemeProvider = ({ children }) => {
  const [bg, setBg] = useState( {name: 'Dark', value: 'radial-gradient(circle, #222, #333, #111, #444)', fontColor: '#fff' })
  const [appColor, setAppColor] = useState('0, 255, 191');

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--bg-gradient',
      `${bg.value}`
    );
    document.documentElement.style.setProperty(
      '--app-color',
      `rgba(${appColor}, 0.07)`
    );
    document.documentElement.style.setProperty(
      '--scrollbar-color',
      `rgba(${appColor}, 0.21)`
    );
    document.documentElement.style.setProperty(
      '--hover-color',
      `rgba(${appColor}, 0.21)`
    );
    document.documentElement.style.setProperty(
      '--selected-color',
      `rgba(${appColor}, 0.21)`
    );
    document.documentElement.style.setProperty('--app-font-color', bg.fontColor);
  }, [appColor, bg]);

  const updateTheme = (color) => {
    setAppColor(color);
  };

    const updateBg = (bg) => {
    setBg(bg);
  };

  return (
    <ThemeContext.Provider value={{ bg, appColor, updateTheme, updateBg, themes: DEFAULT_THEMES, bgs: DEFAULT_BGS }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);