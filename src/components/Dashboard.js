import React, { useEffect, useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Title,
  Tooltip,
  Legend as ChartLegend,
} from 'chart.js';
import { Bar, Line, Doughnut, Radar, PolarArea } from 'react-chartjs-2';
import PreValidation from './PreValidation';
import LineOfTreatment from './LineOfTreatment';
import HospitalAnalysis from './HospitalAnalysis';
import HospitalPanel from './HospitalPanel';
// DUMMY DATA - delete src/data/dummy/ to remove
import { lookupDummyHospitals } from '../data/dummy/hospitals';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Title,
  Tooltip,
  ChartLegend
);

/* ---------------------------------------------------------------------------
 * Static data
 * ------------------------------------------------------------------------- */
const kpis = [
  { label: 'Med approval', value: '87%', sub: 'Target 85%', trend: 'up', delta: '+2.1' },
  { label: 'BPA efficiency', value: '79%', sub: 'Target 90%', trend: 'down', delta: '-1.4' },
  { label: 'Post-audit', value: '83%', sub: 'On track', trend: 'up', delta: '+0.8' },
  { label: 'Concurrent audit', value: '79%', sub: 'Avg agencies', trend: 'flat', delta: '0.0' },
  { label: 'Pharma spend', value: '₹18.4L', sub: '+12% MoM', trend: 'up', delta: '+12%' },
  { label: 'Flagged bills', value: '94', sub: 'Need review', trend: 'down', delta: '-6' },
];

const sectionOptions = [
  { id: 's3', label: 'Dashboard' },
  { id: 's1', label: 'Pre-Validation' },
  { id: 's2', label: 'Line of Treatment' },
  { id: 's4', label: 'Hosp / RC Analysis' },
];

const regions = [
  { name: 'North',   load: 1240, pct: 82, level: 'high', x: 46, y: 18 },
  { name: 'East',    load: 1080, pct: 72, level: 'high', x: 66, y: 44 },
  { name: 'South',   load:  960, pct: 64, level: 'mid',  x: 45, y: 78 },
  { name: 'West',    load:  780, pct: 52, level: 'mid',  x: 27, y: 53 },
  { name: 'Central', load:  620, pct: 41, level: 'low',  x: 47, y: 51 },
];

/* ---------------------------------------------------------------------------
 * Datasets - chart type chosen for best visual fit
 * ------------------------------------------------------------------------- */

// 1. Seasonal disease pattern -> STACKED AREA LINE
const diseaseSeasonal = {
  labels: ['Monsoon', 'Post-Monsoon', 'Winter', 'Summer'],
  datasets: [
    {
      label: 'Respiratory',
      data: [340, 210, 380, 120],
      backgroundColor: 'rgba(47, 128, 237, 0.45)',
      borderColor: '#2f80ed',
      borderWidth: 2,
      pointRadius: 3,
      pointBackgroundColor: '#2f80ed',
      tension: 0.4,
      fill: true,
    },
    {
      label: 'Vector-borne',
      data: [280, 190, 60, 80],
      backgroundColor: 'rgba(245, 166, 35, 0.45)',
      borderColor: '#f5a623',
      borderWidth: 2,
      pointRadius: 3,
      pointBackgroundColor: '#f5a623',
      tension: 0.4,
      fill: true,
    },
    {
      label: 'Gastro',
      data: [180, 100, 90, 200],
      backgroundColor: 'rgba(46, 157, 73, 0.45)',
      borderColor: '#2e9d49',
      borderWidth: 2,
      pointRadius: 3,
      pointBackgroundColor: '#2e9d49',
      tension: 0.4,
      fill: true,
    },
  ],
};

// 2. Expenditure increase by disease -> HORIZONTAL BAR
const diseaseIncrease = {
  labels: ['Oncology', 'Cardiac', 'Nephro', 'Ortho', 'Maternal', 'Resp'],
  datasets: [
    {
      label: '% increase',
      data: [9.8, 8.4, 6.7, 6.2, 5.1, 4.3],
      backgroundColor: ['#ef5350', '#f5a623', '#2f80ed', '#8e6bd8', '#2e9d49', '#26c6da'],
      borderRadius: 6,
      barThickness: 14,
    },
  ],
};

// 3. Revenue Hospital vs RC -> COMBO (stacked bars + total trend line)
const revenueMonthly = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    {
      type: 'bar',
      label: 'Hospital',
      data: [68, 72, 65, 80, 76, 84],
      backgroundColor: '#2e9d49',
      borderRadius: 4,
      stack: 'rev',
      barThickness: 18,
    },
    {
      type: 'bar',
      label: 'RC',
      data: [32, 28, 35, 20, 24, 16],
      backgroundColor: '#8e6bd8',
      borderRadius: 4,
      stack: 'rev',
      barThickness: 18,
    },
    {
      type: 'line',
      label: 'Total',
      data: [100, 100, 100, 100, 100, 100],
      borderColor: '#1d4ed8',
      backgroundColor: 'transparent',
      borderWidth: 2,
      tension: 0.3,
      pointRadius: 3,
      pointBackgroundColor: '#1d4ed8',
    },
  ],
};

// 4. Audit signal mix -> RADAR (current vs target)
const auditSignals = {
  labels: ['Med approval', 'BPA gap', 'Post-audit', 'Concurrent', 'Pharma'],
  datasets: [
    {
      label: 'Current',
      data: [87, 79, 83, 79, 72],
      backgroundColor: 'rgba(20, 115, 220, 0.25)',
      borderColor: '#1473dc',
      borderWidth: 2,
      pointBackgroundColor: '#1473dc',
      pointRadius: 3,
    },
    {
      label: 'Target',
      data: [85, 90, 80, 85, 80],
      backgroundColor: 'rgba(46, 157, 73, 0.10)',
      borderColor: '#2e9d49',
      borderDash: [5, 4],
      borderWidth: 2,
      pointBackgroundColor: '#2e9d49',
      pointRadius: 2,
    },
  ],
};

// 5. Region disease load -> POLAR AREA
const regionLoad = {
  labels: regions.map((r) => r.name),
  datasets: [
    {
      data: regions.map((r) => r.load),
      backgroundColor: [
        'rgba(239, 83, 80, 0.78)',
        'rgba(245, 166, 35, 0.78)',
        'rgba(46, 157, 73, 0.78)',
        'rgba(47, 128, 237, 0.78)',
        'rgba(142, 107, 216, 0.78)',
      ],
      borderColor: '#ffffff',
      borderWidth: 2,
    },
  ],
};

const efficiencyRows = [
  { metric: 'Med approval (3.4)', score: 87, status: 'Good', tone: 'green' },
  { metric: 'BPA efficiency (3.5)', score: 79, status: 'Low', tone: 'orange' },
  { metric: 'Post-audit (3.6)', score: 83, status: 'OK', tone: 'green' },
];

const agencyRows = [
  { agency: 'Agency A', score: 92, status: 'Top', tone: 'green' },
  { agency: 'Agency B', score: 78, status: 'Avg', tone: 'orange' },
  { agency: 'Agency C', score: 85, status: 'Good', tone: 'green' },
  { agency: 'Agency D', score: 61, status: 'Low', tone: 'red' },
];

/* ---------------------------------------------------------------------------
 * Map helpers (unchanged)
 * ------------------------------------------------------------------------- */
const MAP_WIDTH = 720;
const MAP_HEIGHT = 860;
const MAP_PADDING = 18;

function flattenCoordinates(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'Polygon') return geometry.coordinates.flat(1);
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat(2);
  return [];
}

function getFeatureRings(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  return [];
}

function getBounds(features) {
  const points = features.flatMap((feature) => flattenCoordinates(feature.geometry));
  return points.reduce(
    (acc, point) => ({
      minLon: Math.min(acc.minLon, point[0]),
      maxLon: Math.max(acc.maxLon, point[0]),
      minLat: Math.min(acc.minLat, point[1]),
      maxLat: Math.max(acc.maxLat, point[1]),
    }),
    { minLon: Infinity, maxLon: -Infinity, minLat: Infinity, maxLat: -Infinity }
  );
}

function createProjection(bounds) {
  const lonRange = bounds.maxLon - bounds.minLon || 1;
  const latRange = bounds.maxLat - bounds.minLat || 1;
  const scale = Math.min(
    (MAP_WIDTH - MAP_PADDING * 2) / lonRange,
    (MAP_HEIGHT - MAP_PADDING * 2) / latRange
  );
  const offsetX = (MAP_WIDTH - lonRange * scale) / 2;
  const offsetY = (MAP_HEIGHT - latRange * scale) / 2;

  return ([lon, lat]) => [
    offsetX + (lon - bounds.minLon) * scale,
    MAP_HEIGHT - offsetY - (lat - bounds.minLat) * scale,
  ];
}

function pathFromGeometry(geometry, project) {
  return getFeatureRings(geometry)
    .map((ring) => {
      const points = ring.map(project);
      if (!points.length) return '';
      const [startX, startY] = points[0];
      const lines = points.slice(1).map(([x, y]) => `L${x.toFixed(2)} ${y.toFixed(2)}`);
      return `M${startX.toFixed(2)} ${startY.toFixed(2)} ${lines.join(' ')} Z`;
    })
    .join(' ');
}

function getStateName(feature) {
  return feature?.properties?.STNAME || feature?.properties?.STNAME_SH || 'State';
}
function getDistrictName(feature) {
  return feature?.properties?.dtname || feature?.properties?.DISTRICT || 'District';
}
function normalizeName(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}
function parseMetric(value) {
  const parsed = Number(String(value || '').replace(/[^0-9.-]/g, ''));
  return Number.isFinite(parsed) ? parsed : null;
}
function getKpiMetric(scope) {
  const firstMetric = scope?.kpis?.[0]?.value;
  return parseMetric(scope?.mapMetric ?? firstMetric);
}
function getMetricFill(metric, fallback) {
  if (!Number.isFinite(metric)) return fallback;
  if (metric >= 85) return '#2e9d49';
  if (metric >= 75) return '#ffd43b';
  if (metric >= 65) return '#ffb42b';
  return '#d5534f';
}
function getScopeRecord(scopeData, level, name) {
  const key = normalizeName(name);
  if (!key) return scopeData?.india || null;
  if (level === 'district') return scopeData?.districts?.[key] || null;
  return scopeData?.states?.[key] || null;
}

/* ---------------------------------------------------------------------------
 * Chart options
 * ------------------------------------------------------------------------- */
const baseTitle = (text) => ({
  display: true,
  text,
  color: '#1d2438',
  font: { size: 12, weight: '700' },
  padding: { bottom: 8 },
  align: 'start',
});

const baseTooltip = {
  backgroundColor: '#0f172a',
  titleColor: '#fff',
  bodyColor: '#e2e8f0',
  padding: 8,
  cornerRadius: 6,
  displayColors: true,
  boxWidth: 8,
  boxHeight: 8,
};

const seasonalOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: {
    legend: { display: false },
    title: baseTitle('Seasonal disease pattern'),
    tooltip: baseTooltip,
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#1f2937', font: { size: 10, weight: '700' } } },
    y: {
      stacked: true,
      beginAtZero: true,
      grid: { color: '#eef2f7' },
      ticks: { color: '#344054', font: { size: 10 } },
    },
  },
  elements: { line: { borderJoinStyle: 'round' } },
};

const horizontalBarOptions = {
  indexAxis: 'y',
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: baseTitle('Expenditure increase by disease (%)'),
    tooltip: baseTooltip,
  },
  scales: {
    x: {
      beginAtZero: true,
      grid: { color: '#eef2f7' },
      ticks: { color: '#344054', font: { size: 10 }, callback: (v) => `${v}%` },
    },
    y: { grid: { display: false }, ticks: { color: '#1f2937', font: { size: 10, weight: '700' } } },
  },
};

const revenueComboOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: {
    legend: { display: false },
    title: baseTitle('Revenue mix - Hospital vs RC'),
    tooltip: baseTooltip,
  },
  scales: {
    x: { stacked: true, grid: { display: false }, ticks: { color: '#1f2937', font: { size: 10, weight: '700' } } },
    y: {
      stacked: true,
      beginAtZero: true,
      grid: { color: '#eef2f7' },
      ticks: { color: '#344054', font: { size: 10 } },
    },
  },
};

const radarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: true, position: 'bottom', labels: { boxWidth: 10, font: { size: 10 }, color: '#344054' } },
    title: baseTitle('Audit signal - current vs target'),
    tooltip: baseTooltip,
  },
  scales: {
    r: {
      angleLines: { color: '#e5edf5' },
      grid: { color: '#e5edf5' },
      pointLabels: { color: '#344054', font: { size: 10, weight: '700' } },
      ticks: { display: false, stepSize: 20 },
      suggestedMin: 0,
      suggestedMax: 100,
    },
  },
};

const polarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: true, position: 'right', labels: { boxWidth: 10, font: { size: 10 }, color: '#344054' } },
    title: baseTitle('Region disease load'),
    tooltip: baseTooltip,
  },
  scales: {
    r: {
      grid: { color: '#e5edf5' },
      angleLines: { color: '#e5edf5' },
      ticks: { display: false },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '68%',
  plugins: {
    legend: { display: true, position: 'bottom', labels: { boxWidth: 10, font: { size: 10 }, color: '#344054' } },
    title: baseTitle('Concurrent audit - agency split'),
    tooltip: baseTooltip,
  },
};

/* ---------------------------------------------------------------------------
 * Tiny presentational helpers
 * ------------------------------------------------------------------------- */
function TrendChip({ trend, delta }) {
  const cls = `morth-trend-chip ${trend}`;
  const arrow = trend === 'up' ? '▲' : trend === 'down' ? '▼' : '▬';
  return <span className={cls}>{arrow} {delta}</span>;
}

function KpiCard({ item }) {
  return (
    <article className="morth-kpi-card">
      <div className="morth-kpi-row">
        <span className="morth-kpi-label">{item.label}</span>
        {item.trend && <TrendChip trend={item.trend} delta={item.delta} />}
      </div>
      <strong>{item.value}</strong>
      <small>{item.sub}</small>
    </article>
  );
}

function GaugeRow({ label, score, tone }) {
  const cls = tone === 'green' ? 'g' : tone === 'orange' ? 'a' : 'r';
  return (
    <div className="morth-gauge-row">
      <div className="morth-gauge-head">
        <span>{label}</span>
        <strong className={`morth-gauge-val ${cls}`}>{score}%</strong>
      </div>
      <div className="morth-gauge-track">
        <i className={cls} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

function Legend({ items }) {
  return (
    <div className="morth-chart-legend">
      {items.map((item) => (
        <span key={item.label}>
          <i style={{ background: item.color }} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Standalone Revenue / Efficiency views
 * ------------------------------------------------------------------------- */
function RevenueView({ scopeKpis = kpis }) {
  const hospitalRevenue = scopeKpis.find((i) => normalizeName(i.label).includes('hospitalrevenue'))?.value || '₹84L';
  const rcRevenue = scopeKpis.find((i) => normalizeName(i.label).includes('rcrevenue'))?.value || '₹16L';
  const pharmaSpend = scopeKpis.find((i) => normalizeName(i.label).includes('pharmaspend'))?.value || '₹18.4L';
  const flaggedBills = scopeKpis.find((i) => normalizeName(i.label).includes('flaggedpharmabills'))?.value || '94';

  return (
    <div className="morth-tabs-card">
      <div className="morth-summary-title">
        <h3>Revenue</h3>
        <span>India</span>
      </div>

      <div className="morth-kpi-panel morth-kpi-panel-compact">
        <KpiCard item={{ label: 'Hospital revenue', value: hospitalRevenue, sub: 'Latest month', trend: 'up', delta: '+4%' }} />
        <KpiCard item={{ label: 'RC revenue', value: rcRevenue, sub: 'Latest month', trend: 'down', delta: '-3%' }} />
        <KpiCard item={{ label: 'Pharma spend', value: pharmaSpend, sub: '+12% MoM', trend: 'up', delta: '+12%' }} />
      </div>

      <div className="morth-chart-grid">
        <article className="morth-chart-card">
          <div className="morth-chart-area">
            <Bar data={revenueMonthly} options={revenueComboOptions} />
          </div>
          <Legend items={[
            { color: '#2e9d49', label: 'Hospital' },
            { color: '#8e6bd8', label: 'RC' },
            { color: '#1d4ed8', label: 'Total trend' },
          ]} />
        </article>

        <article className="morth-table-card">
          <h4>Revenue Summary</h4>
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Hospital</td><td>{hospitalRevenue}</td><td>Current</td></tr>
              <tr><td>RC</td><td>{rcRevenue}</td><td>Current</td></tr>
              <tr><td>Pharma spend</td><td>{pharmaSpend}</td><td>+12% MoM</td></tr>
              <tr><td>Flagged pharma bills</td><td>{flaggedBills}</td><td>Review</td></tr>
            </tbody>
          </table>
        </article>
      </div>
    </div>
  );
}

function EfficiencyView({ scopeKpis = kpis }) {
  return (
    <div className="morth-tabs-card">
      <div className="morth-summary-title">
        <h3>Efficiency scores</h3>
        <span>India</span>
      </div>

      <div className="morth-kpi-panel morth-kpi-panel-compact">
        {scopeKpis.slice(0, 4).map((item) => <KpiCard key={item.label} item={item} />)}
      </div>

      <div className="morth-lower-grid">
        <article className="morth-table-card">
          <h4>3.4 - 3.6 Efficiency scores</h4>
          {efficiencyRows.map((r) => (
            <GaugeRow key={r.metric} label={r.metric} score={r.score} tone={r.tone} />
          ))}
        </article>

        <article className="morth-table-card">
          <h4>3.7 Concurrent audit agencies</h4>
          {agencyRows.map((r) => (
            <GaugeRow key={r.agency} label={r.agency} score={r.score} tone={r.tone} />
          ))}
        </article>
      </div>

      <div className="morth-chart-grid">
        <article className="morth-chart-card">
          <div className="morth-chart-area">
            <Radar data={auditSignals} options={radarOptions} />
          </div>
        </article>
        <article className="morth-chart-card">
          <div className="morth-chart-area">
            <Doughnut
              data={{
                labels: agencyRows.map((r) => r.agency),
                datasets: [
                  {
                    data: agencyRows.map((r) => r.score),
                    backgroundColor: ['#2e9d49', '#f5a623', '#2f80ed', '#ef5350'],
                    borderWidth: 0,
                  },
                ],
              }}
              options={doughnutOptions}
            />
          </div>
        </article>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Main Dashboard
 * ------------------------------------------------------------------------- */
function Dashboard({ activeSection = 's3', onSectionChange }) {
  const [stateGeoJson, setStateGeoJson] = useState(null);
  const [districtGeoJson, setDistrictGeoJson] = useState(null);
  const [scopeData, setScopeData] = useState(null);
  const [selectedStateName, setSelectedStateName] = useState(null);
  const [selectedDistrictName, setSelectedDistrictName] = useState(null);

  useEffect(() => {
    const publicBase = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
    fetch(`${publicBase}/data/INDIA_STATES.geojson`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(setStateGeoJson)
      .catch((e) => console.error('Failed to load state GeoJSON:', e));

    fetch(`${publicBase}/data/echs-scope-data.json`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(setScopeData)
      .catch(() => setScopeData({ india: { kpis }, states: {}, districts: {} }));
  }, []);

  useEffect(() => {
    if (!selectedStateName || districtGeoJson) return;
    const publicBase = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
    fetch(`${publicBase}/data/INDIA_DISTRICTS.geojson`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(setDistrictGeoJson)
      .catch((e) => console.error('Failed to load district GeoJSON:', e));
  }, [districtGeoJson, selectedStateName]);

  const mapPaths = useMemo(() => {
    const features = stateGeoJson?.features || [];
    if (!features.length) return [];

    const selectedKey = normalizeName(selectedStateName);
    const districtFeatures = selectedStateName
      ? (districtGeoJson?.features || []).filter(
          (f) => normalizeName(f?.properties?.stname) === selectedKey
        )
      : [];
    const visibleFeatures = districtFeatures.length ? districtFeatures : features;
    const bounds = getBounds(visibleFeatures);
    const project = createProjection(bounds);

    return visibleFeatures.map((feature, index) => ({
      id: feature.id || index,
      d: pathFromGeometry(feature.geometry, project),
      fill: (() => {
        const pathType = districtFeatures.length ? 'district' : 'state';
        const label = districtFeatures.length ? getDistrictName(feature) : getStateName(feature);
        const scoped = getScopeRecord(scopeData, pathType, label);
        return getMetricFill(getKpiMetric(scoped), '#c8d6e5');
      })(),
      label: districtFeatures.length ? getDistrictName(feature) : getStateName(feature),
      type: districtFeatures.length ? 'district' : 'state',
    }));
  }, [districtGeoJson, scopeData, selectedStateName, stateGeoJson]);

  const selectedSection = sectionOptions.find((i) => i.id === activeSection) || sectionOptions[0];
  const showDashboardSummary = activeSection === 's3';
  const selectedScopeLevel = selectedDistrictName ? 'district' : selectedStateName ? 'state' : 'india';
  const selectedScopeName = selectedDistrictName || selectedStateName || 'India';
  const selectedScopeData =
    getScopeRecord(scopeData, selectedScopeLevel, selectedScopeName) ||
    scopeData?.india ||
    { kpis };
  const baseKpis = selectedScopeData?.kpis || kpis;

  // Derive scope-aware KPI cards from the dummy hospital dataset so the
  // right-side cardviews actually reflect the selected state / district.
  const hospitalStats = useMemo(
    () => lookupDummyHospitals(selectedScopeLevel, selectedScopeName),
    [selectedScopeLevel, selectedScopeName]
  );

  const currentKpis = useMemo(() => {
    const total = hospitalStats.total;
    if (!total) return baseKpis;

    const echs = hospitalStats.echsCount;
    const govt = hospitalStats.byType.Govt || 0;
    const priv = hospitalStats.byType.Private || 0;
    const trust = hospitalStats.byType.Trust || 0;
    const beds = hospitalStats.beds;
    const echsPct = Math.round((echs / total) * 100);

    return [
      { label: 'Hospitals',     value: String(total),                    sub: 'In scope',         trend: 'up',   delta: '+2' },
      { label: 'ECHS empanel.', value: String(echs),                     sub: `${echsPct}% of total`, trend: 'up',   delta: '+1' },
      { label: 'Total beds',    value: `${(beds / 1000).toFixed(1)}k`,   sub: 'Capacity',         trend: 'up',   delta: '+1.4%' },
      { label: 'Govt',          value: String(govt),                     sub: 'Public',           trend: 'flat', delta: '0' },
      { label: 'Private',       value: String(priv),                     sub: 'Empanelled',       trend: 'up',   delta: '+1' },
      { label: 'Trust',         value: String(trust),                    sub: 'Charitable',       trend: 'flat', delta: '0' },
    ];
  }, [hospitalStats, baseKpis]);
  const hasScopedBusinessData =
    selectedScopeLevel === 'india' || Boolean(getScopeRecord(scopeData, selectedScopeLevel, selectedScopeName));

  return (
    <div className="morth-analytics-shell">
      <header className="morth-topbar">
        <div className="morth-brand">
          <div className="morth-logo">E</div>
          <h1>Health Stack</h1>
        </div>
        <div className="morth-title">ECHS Health Audit System - Disease, Revenue &amp; Efficiency Analysis</div>
      </header>

      <div className="morth-filterbar">
        <select
          aria-label="ECHS section selector"
          value={activeSection}
          onChange={(event) => onSectionChange?.(event.target.value)}
        >
          {sectionOptions.map((item) => (
            <option key={item.id} value={item.id}>{item.label}</option>
          ))}
        </select>
        <nav className="morth-breadcrumb" aria-label="Map breadcrumb">
          <button
            type="button"
            className="morth-breadcrumb-item morth-breadcrumb-india"
            onClick={() => { setSelectedStateName(null); setSelectedDistrictName(null); }}
          >India</button>
          {selectedStateName && (
            <button
              type="button"
              className="morth-breadcrumb-item morth-breadcrumb-state"
              onClick={() => setSelectedDistrictName(null)}
            >
              <span className="morth-breadcrumb-separator">{'›'}</span>{selectedStateName}
            </button>
          )}
          {selectedDistrictName && (
            <span className="morth-breadcrumb-item morth-breadcrumb-district">
              <span className="morth-breadcrumb-separator">{'›'}</span>{selectedDistrictName}
            </span>
          )}
        </nav>
        <div className="morth-filter-spacer" />
        <span className="morth-live-pill"><i /> Live &middot; Q1 2025</span>
      </div>

      <main className="morth-dashboard-grid">
        <section className="morth-map-panel" aria-label="Region-wise disease load">
          <div className="morth-map-canvas">
            <svg
              className="morth-state-map"
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              role="img"
              aria-label="India states map"
            >
              {mapPaths.map((path) => (
                <path
                  key={`${path.type}-${path.id}`}
                  d={path.d}
                  fill={path.fill}
                  role="button"
                  tabIndex={0}
                  aria-label={path.type === 'state' ? `Open ${path.label} districts` : `Select ${path.label}`}
                  onClick={() => {
                    if (path.type === 'state') { setSelectedStateName(path.label); setSelectedDistrictName(null); }
                    if (path.type === 'district') setSelectedDistrictName(path.label);
                  }}
                  onKeyDown={(event) => {
                    if ((path.type === 'state' || path.type === 'district') && (event.key === 'Enter' || event.key === ' ')) {
                      event.preventDefault();
                      if (path.type === 'state') { setSelectedStateName(path.label); setSelectedDistrictName(null); }
                      if (path.type === 'district') setSelectedDistrictName(path.label);
                    }
                  }}
                >
                  <title>{path.label}</title>
                </path>
              ))}
            </svg>
            {!selectedStateName && regions.map((region) => (
              <div
                key={region.name}
                className={`morth-region-pin ${region.level}`}
                style={{ left: `${region.x}%`, top: `${region.y}%` }}
              >
                <b>{region.name}</b>
                <span>{region.load}</span>
              </div>
            ))}
          </div>
          <div className="morth-map-legend">
            <span><i style={{ background: '#2e9d49' }} /> &ge; 85%</span>
            <span><i style={{ background: '#ffd43b' }} /> 75-84%</span>
            <span><i style={{ background: '#ffb42b' }} /> 65-74%</span>
            <span><i style={{ background: '#d5534f' }} /> &lt; 65%</span>
          </div>
          <div className="morth-map-tools">
            <button type="button">+</button>
            <button type="button">{'−'}</button>
          </div>

          <HospitalPanel
            scopeLevel={selectedScopeLevel}
            scopeName={selectedScopeName}
          />
        </section>

        <section className="morth-right-panel">
          <h2>{selectedScopeLevel === 'india' ? selectedSection.label : `${selectedSection.label} - ${selectedScopeName}`}</h2>

          {showDashboardSummary && (
            <div className="morth-kpi-panel morth-kpi-panel-6">
              {currentKpis.map((item) => <KpiCard key={item.label} item={item} />)}
            </div>
          )}
          {!hasScopedBusinessData && (
            <div className="morth-data-note">
              Scoped ECHS data is not available for {selectedScopeName}; India aggregate is shown.
            </div>
          )}


          {showDashboardSummary ? (
            <div className="morth-tabs-card">
              <div className="morth-summary-title">
                <h3>Global Summaries</h3>
                <span>{selectedScopeName}</span>
              </div>

              {/* Row 1 - Stacked Area + Horizontal Bar */}
              <div className="morth-chart-grid">
                <article className="morth-chart-card">
                  <div className="morth-chart-area">
                    <Line data={diseaseSeasonal} options={seasonalOptions} />
                  </div>
                  <Legend items={[
                    { color: '#2f80ed', label: 'Respiratory' },
                    { color: '#f5a623', label: 'Vector-borne' },
                    { color: '#2e9d49', label: 'Gastro' },
                  ]} />
                </article>

                <article className="morth-chart-card">
                  <div className="morth-chart-area">
                    <Bar data={diseaseIncrease} options={horizontalBarOptions} />
                  </div>
                </article>
              </div>

              {/* Row 2 - Combo Revenue + Radar */}
              <div className="morth-chart-grid">
                <article className="morth-chart-card">
                  <div className="morth-chart-area">
                    <Bar data={revenueMonthly} options={revenueComboOptions} />
                  </div>
                  <Legend items={[
                    { color: '#2e9d49', label: 'Hospital' },
                    { color: '#8e6bd8', label: 'RC' },
                    { color: '#1d4ed8', label: 'Total trend' },
                  ]} />
                </article>

                <article className="morth-chart-card">
                  <div className="morth-chart-area">
                    <Radar data={auditSignals} options={radarOptions} />
                  </div>
                </article>
              </div>

              {/* Row 3 - Polar Area regions + Efficiency gauges */}
              <div className="morth-lower-grid">
                <article className="morth-chart-card">
                  <div className="morth-chart-area compact">
                    <PolarArea data={regionLoad} options={polarOptions} />
                  </div>
                </article>

                <article className="morth-table-card">
                  <h4>Efficiency scores (3.4 - 3.6)</h4>
                  {efficiencyRows.map((r) => (
                    <GaugeRow key={r.metric} label={r.metric} score={r.score} tone={r.tone} />
                  ))}
                </article>
              </div>

              {/* Row 4 - Agency table */}
              <article className="morth-table-card">
                <h4>Agency-wise Summary</h4>
                <div className="morth-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Agency</th>
                        <th>Score</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agencyRows.map((row) => (
                        <tr key={row.agency}>
                          <td>{row.agency}</td>
                          <td className={row.tone}>{row.score}%</td>
                          <td>{row.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </div>
          ) : (
            <>
              {(activeSection === 's1' || activeSection === 's2' || activeSection === 's4') && (
                <div className="morth-tabs-card echs-section-content">
                  {activeSection === 's1' && <PreValidation />}
                  {activeSection === 's2' && <LineOfTreatment />}
                  {activeSection === 's4' && <HospitalAnalysis />}
                </div>
              )}
              {activeSection === 'revenue' && <RevenueView scopeKpis={currentKpis} />}
              {activeSection === 'efficiency' && <EfficiencyView scopeKpis={currentKpis} />}
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
