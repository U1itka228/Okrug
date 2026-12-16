import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="header">
      <NavLink className="brand" to="/"><span className="brand-mark">●</span> Округ</NavLink>
      <nav className="navigation">
        <NavLink to="/" end>Лента</NavLink>
        <NavLink to="/profile">Мой профиль</NavLink>
        <NavLink to="/settings">Настройки</NavLink>
        <div className="nav-divider" />
        <NavLink to="/weather">Погода</NavLink>
        <NavLink to="/currency">Курс валют</NavLink>
        <NavLink to="/about">О проекте</NavLink>
      </nav>
      <button className="theme-switch" onClick={toggleTheme}>
        {theme === 'light' ? '◐ Тёмная тема' : '☀ Светлая тема'}
      </button>
    </header>
  );
}
export default Header;
