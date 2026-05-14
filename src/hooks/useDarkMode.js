import { useTheme } from '../context/ThemeContext';

export const useDarkMode = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  return [darkMode, toggleDarkMode];
};
