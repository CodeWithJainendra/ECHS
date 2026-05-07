import React, { useEffect, useMemo, useState } from 'react';
// DUMMY DATA SOURCE — delete `src/data/dummy/` to remove demo data.
import { lookupDummyHospitals } from '../data/dummy/hospitals';

/**
 * HospitalPanel - floating widget on the map's top-right.
 * Search input on top, full hospital list below (filtered by search).
 * Analytics totals live in the right-side cardviews; this panel is
 * specifically for finding/browsing hospitals.
 */
function HospitalPanel({ scopeLevel = 'india', scopeName = 'India' }) {
  const [open, setOpen] = useState(true);
  const [search, setSearch] = useState('');

  const stats = useMemo(
    () => lookupDummyHospitals(scopeLevel, scopeName),
    [scopeLevel, scopeName]
  );

  // Reset search on scope change
  useEffect(() => {
    setSearch('');
  }, [scopeLevel, scopeName]);

  const query = search.trim().toLowerCase();
  const visible = useMemo(() => {
    if (!query) return stats.hospitals;
    return stats.hospitals.filter((h) =>
      h.name.toLowerCase().includes(query) ||
      h.city.toLowerCase().includes(query) ||
      h.specialty.toLowerCase().includes(query)
    );
  }, [query, stats.hospitals]);

  const total = stats.total;

  return (
    <aside
      className={`morth-hospital-panel ${open ? 'open' : 'collapsed'}`}
      aria-label="Hospital list for selected scope"
    >
      <header className="morth-hosp-head">
        <div>
          <strong>Hospitals</strong>
          <span title={scopeName}>{scopeName}</span>
        </div>
        <button
          type="button"
          className="morth-hosp-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Collapse panel' : 'Expand panel'}
        >
          {open ? '–' : '+'}
        </button>
      </header>

      {open && (
        total === 0 ? (
          <div className="morth-hosp-empty">
            <p>No hospital records for <b>{scopeName}</b>.</p>
            <small>Click a state or district on the map.</small>
          </div>
        ) : (
          <>
            {/* Search at the top */}
            <div className="morth-hosp-search">
              <svg className="morth-hosp-search-icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <line x1="11" y1="11" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Search hospital, city, specialty…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search hospitals"
              />
              {search && (
                <button
                  type="button"
                  className="morth-hosp-search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* Hospital list */}
            <div className="morth-hosp-list-wrap">
              {visible.length === 0 ? (
                <div className="morth-hosp-search-empty">
                  No hospital matches "<b>{search}</b>".
                </div>
              ) : (
                <ul className="morth-hosp-list">
                  {visible.map((h) => {
                    const tone = h.type === 'Govt' ? 'g' : h.type === 'Trust' ? 'p' : 'b';
                    return (
                      <li key={h.id} className="morth-hosp-row">
                        <div className="morth-hosp-row-head">
                          <span className="morth-hosp-name" title={h.name}>{h.name}</span>
                          <span className={`morth-hosp-tag ${tone}`}>{h.type}</span>
                        </div>
                        <div className="morth-hosp-row-meta">
                          <span>{h.city}</span>
                          <span>·</span>
                          <span>{h.beds.toLocaleString()} beds</span>
                          {h.echs && <span className="morth-hosp-echs-pill">ECHS</span>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <footer className="morth-hosp-foot">
              {query
                ? `${visible.length} match${visible.length === 1 ? '' : 'es'} of ${total} · DUMMY DATA`
                : `${total} hospitals · DUMMY DATA`}
            </footer>
          </>
        )
      )}
    </aside>
  );
}

export default HospitalPanel;
