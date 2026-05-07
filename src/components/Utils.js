import React from 'react';
import '../Utils.css';

export function KCard({ label, value, badgeText, badgeType = 'b' }) {
  return (
    <div className={`kcard kcard-${badgeType}`}>
      <div className="klbl">{label}</div>
      <div className="kval">{value}</div>
      <span className={`badge ${badgeType}`}>{badgeText}</span>
    </div>
  );
}

export function Panel({ title, children }) {
  return (
    <div className="panel">
      {title && <div className="ptitle">{title}</div>}
      {children}
    </div>
  );
}

export function BarItem({ label, value, percentage, color }) {
  return (
    <div className="bar-i">
      <div className="bar-l">
        <span>{label}</span>
        <span>{value || percentage}</span>
      </div>
      <div className="bar-t">
        <div 
          className="bar-f" 
          style={{ 
            width: typeof percentage === 'string' ? percentage : `${percentage}%`,
            background: color 
          }}
        ></div>
      </div>
    </div>
  );
}

export function KeyValueLine({ label, value, badge }) {
  return (
    <div className="kl">
      <span className="kln">{label}</span>
      <span className="klv">
        {value}
        {badge && <span className={`badge ${badge.type}`}>{badge.text}</span>}
      </span>
    </div>
  );
}

export function Legend({ items }) {
  return (
    <div className="legend">
      {items.map((item, idx) => (
        <span key={idx}>
          <span className="ldot" style={{ background: item.color }}></span>
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function EfficiencyRow({ label, percentage, badge }) {
  return (
    <div className="eff-r">
      <span className="eff-l">{label}</span>
      <div className="eff-b">
        <div 
          className="eff-f" 
          style={{ 
            width: `${percentage}%`,
            background: percentage >= 85 ? '#1D9E75' : percentage >= 75 ? '#EF9F27' : '#E24B4A'
          }}
        ></div>
      </div>
      <span className="eff-v">{percentage}%</span>
      {badge && <span className={`badge ${badge.type}`}>{badge.text}</span>}
    </div>
  );
}
