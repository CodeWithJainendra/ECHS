import React from 'react';
import '../Sidebar.css';

const SidebarIcon = ({ type }) => {
  if (type === 'grid') {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    );
  } else if (type === 'chart') {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2 11 L5 7 L8 9 L12 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  } else if (type === 'bars') {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1" y="7" width="3" height="6" rx="0.5" fill="currentColor"/>
        <rect x="5.5" y="4" width="3" height="9" rx="0.5" fill="currentColor"/>
        <rect x="10" y="1" width="3" height="12" rx="0.5" fill="currentColor"/>
      </svg>
    );
  } else if (type === 'clock') {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M7 4v3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    );
  } else if (type === 'plus') {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    );
  }
  return null;
};

function Sidebar({ activeSection, onSectionChange, isOpen }) {
  const items = [
    { id: 's1', label: 'Pre-Validation', icon: 'grid', badge: '4' },
    { id: 's2', label: 'Line of Treatment', icon: 'chart', badge: '4' },
    { id: 's3', label: 'Dashboard', icon: 'bars', badge: '7', badgeOk: true },
    { id: 's4', label: 'Hosp / RC Analysis', icon: 'clock', badge: '6' },
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sb-brand">
        <div className="bname">BPA Monitor</div>
        <div className="bsub">Health Audit System</div>
      </div>

      <div className="sb-section">Audit Sections</div>
      {items.map((item) => (
        <button
          key={item.id}
          className={`sb-item ${activeSection === item.id ? 'active' : ''}`}
          onClick={() => onSectionChange(item.id)}
          style={{ textAlign: 'left' }}
        >
          <div className="sb-icon">
            <SidebarIcon type={item.icon} />
          </div>
          {item.label}
          <span className={`sb-badge ${item.badgeOk ? 'ok' : ''}`}>
            {item.badge}
          </span>
        </button>
      ))}

      <div className="sb-section" style={{ marginTop: '8px' }}>
        Quick view
      </div>
      <button className="sb-item" onClick={() => onSectionChange('s3')} style={{ textAlign: 'left' }}>
        <div className="sb-icon">
          <SidebarIcon type="plus" />
        </div>
        Revenue
      </button>
      <button className="sb-item" onClick={() => onSectionChange('s3')} style={{ textAlign: 'left' }}>
        <div className="sb-icon">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M7 4.5v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            <circle cx="7" cy="9.5" r="0.7" fill="currentColor"/>
          </svg>
        </div>
        Efficiency scores
      </button>

      <div className="sb-footer">Q1 2025 · BPA audit cycle</div>
    </div>
  );
}

export default Sidebar;
