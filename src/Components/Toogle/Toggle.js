import React, { useContext } from 'react';
import './Toggle.css';
import Sun from '@iconscout/react-unicons/icons/uil-sun';
import Moon from '@iconscout/react-unicons/icons/uil-moon';
import { themeContext } from '../../Context';

const Toggle = () => {
  const theme = useContext(themeContext);
  const darkMode = theme?.state?.darkMode ?? true;

  const handleClick = () => {
    theme?.dispatch({ type: 'toggle' });
  };

  return (
    <button
      className="theme-toggle-btn"
      onClick={handleClick}
      aria-label="Toggle theme"
      title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <Moon className={`toggle-icon ${darkMode ? 'active' : ''}`} size="15" />
      <Sun className={`toggle-icon ${!darkMode ? 'active' : ''}`} size="15" />
      <span className={`toggle-slider ${darkMode ? 'dark' : 'light'}`}></span>
    </button>
  );
};

export default Toggle;
