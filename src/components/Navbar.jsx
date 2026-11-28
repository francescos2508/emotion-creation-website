
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import TypingEffect from './TypingEffect.jsx';
import LanguageSelector from './LanguageSelector';
import useSiteConfig from '../hooks/useSiteConfig.js';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button.jsx';

function Navbar() {
  const siteConfig = useSiteConfig();
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const openMenu = () => {
    setIsClosing(false);
    setIsOpen(true);
  };

  const closeMenu = () => {
    setIsClosing(true);

    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 100);
  };

  const toggleMenu = () => (isOpen) ? closeMenu() : openMenu();

  return (
    <header className="navbar">
      <nav className="navbar-links">
        {isOpen && (
          <div className={`nav-overlay ${isClosing ? 'closing' : ''}`} onClick={() => setIsOpen(false)}>
            <nav className={`navbar-menu-cont ${isClosing ? 'closing' : ''}`} onClick={(e) => e.stopPropagation()}>
              <div className='navbar-menu-icon' onClick={toggleMenu}><X /></div>
              <ul className='navbar-list'>
                {siteConfig.navigation.map((item) => (
                  <li key={item.path}>
                    <NavLink to={item.path} onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'navbar-link active' : 'navbar-link'} end={item.path === '/'} >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
        <nav className='navbar-menu-icon' onClick={toggleMenu}><Menu /></nav>
      </nav>
      <nav className="navbar-brand">
        <NavLink to="/">
          <span className='nav-name'>{siteConfig.name}</span>
          <div style={{textAlign: 'center'}}>
            <span className='nav-profession'>{siteConfig.profession}</span>
            {/* <span className='marker'>|</span> */}
            {/* <span className='nav-profession'><TypingEffect words={words} /></span> */}
          </div>

        </NavLink>
      </nav>

      <nav className='navbar-contact'>
        <Button text={siteConfig.contactbtn} to={'/contact'} />
      </nav>

      {/* <nav className='lng-links'>
        <LanguageSelector />
      </nav> */}
    </header>
  );
}

export default Navbar;
