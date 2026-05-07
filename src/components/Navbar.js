import React from 'react';
import '../Navbar.css';

const SECTION_TITLES = {
  s1: 'Pre-Validation',
  s2: 'Line of Treatment',
  s3: 'Dashboard — Analytics',
  s4: 'Analysis (Hospital / RC)',
};

function HamburgerMenu() {
  return (
    <svg className="hamburger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  );
}

function Navbar({ activeSection, selectedPeriod, onPeriodChange, onToggleSidebar }) {
  const periods = ['Q1', 'Q2', 'Q3', 'Q4'];

  return (
    <div className="navbar">
      <button className="hamburger-btn" onClick={onToggleSidebar}>
        <HamburgerMenu />
      </button>
      <div className="nb-title">{SECTION_TITLES[activeSection]}</div>
      {periods.map((period) => (
        <button
          key={period}
          className={`nb-pill ${selectedPeriod === period ? 'sel' : ''}`}
          onClick={() => onPeriodChange(period)}
        >
          {period}
        </button>
      ))}
      <div className="nb-dot"></div>
      <div className="nb-lbl">Live</div>
    </div>
  );
}

export default Navbar;
