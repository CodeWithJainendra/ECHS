import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend as ChartLegend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { KCard, Panel, KeyValueLine, Legend } from './Utils';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  ChartLegend
);

/* ---------------------------------------------------------------------------
 * Palette + tooltips
 * ------------------------------------------------------------------------- */
const C = {
  green: '#16a34a',  greenLight: '#86efac',
  red: '#dc2626',    redLight: '#fca5a5',
  amber: '#f59e0b',  amberLight: '#fcd34d',
  blue: '#2563eb',   blueLight: '#93c5fd',
  indigo: '#4f46e5',
  slate: '#64748b',
  ink: '#0f172a',
  grid: '#eef2f7',
};

const tooltip = {
  backgroundColor: '#0f172a',
  titleColor: '#fff',
  bodyColor: '#e2e8f0',
  padding: 8,
  cornerRadius: 6,
  displayColors: true,
  boxWidth: 8,
  boxHeight: 8,
};

/* ---------------------------------------------------------------------------
 * Center-text plugin (for gauges + doughnuts)
 * ------------------------------------------------------------------------- */
const centerText = {
  id: 'centerText',
  afterDatasetsDraw(chart, _args, opts) {
    if (!opts || !opts.text) return;
    const { ctx, chartArea } = chart;
    const cx = (chartArea.left + chartArea.right) / 2;
    const isHalf = chart.config.options?.circumference === 180;
    const cy = isHalf ? chartArea.bottom - 8 : (chartArea.top + chartArea.bottom) / 2;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = isHalf ? 'bottom' : 'middle';
    ctx.fillStyle = opts.color || C.ink;
    ctx.font = `800 ${opts.size || 22}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(opts.text, cx, isHalf ? cy : cy - 4);
    if (opts.subtext) {
      ctx.fillStyle = C.slate;
      ctx.font = '600 10px system-ui';
      ctx.fillText(opts.subtext, cx, isHalf ? cy + 14 : cy + 14);
    }
    ctx.restore();
  },
};

/* ---------------------------------------------------------------------------
 * 1.1  - Claim documentation. DUAL HALF-DOUGHNUT GAUGES.
 *        Two compliance gauges side-by-side: Sequence 94% / Structure 89%.
 *        Gauge metaphor for compliance reads instantly.
 * ------------------------------------------------------------------------- */
const makeGauge = (value, color) => ({
  labels: ['Compliant', 'Gap'],
  datasets: [
    {
      data: [value, 100 - value],
      backgroundColor: [color, '#eef2f7'],
      borderColor: '#fff',
      borderWidth: 2,
      circumference: 180,
      rotation: 270,
    },
  ],
});

const gaugeOptions = (text) => ({
  responsive: true,
  maintainAspectRatio: false,
  cutout: '72%',
  circumference: 180,
  rotation: 270,
  plugins: {
    legend: { display: false },
    tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` } },
    centerText: { text, size: 24 },
  },
});

/* ---------------------------------------------------------------------------
 * 1.2  - Family admission. DOUGHNUT (kept - share-of-total)
 * ------------------------------------------------------------------------- */
const familyAdmitData = {
  labels: ['Verified', 'Flagged', 'Investigating'],
  datasets: [
    {
      data: [1102, 238, 74],
      backgroundColor: [C.green, C.red, C.amber],
      borderColor: '#fff',
      borderWidth: 3,
      hoverOffset: 8,
    },
  ],
};

const doughnutOptions = (titleText) => ({
  responsive: true,
  maintainAspectRatio: false,
  cutout: '62%',
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      labels: { boxWidth: 10, font: { size: 10 }, color: '#344054' },
    },
    tooltip,
    title: titleText
      ? { display: true, text: titleText, color: '#1d2438', font: { size: 11, weight: '700' }, padding: { bottom: 6 } }
      : { display: false },
  },
});

/* ---------------------------------------------------------------------------
 * 1.3  - Emergency admission pattern.
 *        VERTICAL BAR with per-bar colours - 3 short labels read cleanest
 *        as plain bars.
 * ------------------------------------------------------------------------- */
const emergencyData = {
  labels: ['Individual', 'Hospital', 'PC approval'],
  datasets: [
    {
      label: '%',
      data: [52, 31, 17],
      backgroundColor: [C.green, C.blue, C.amber],
      borderRadius: 8,
      maxBarThickness: 56,
    },
  ],
};

const verticalBarOptions = (yMax = 60, suffix = '%') => ({
  responsive: true,
  maintainAspectRatio: false,
  layout: { padding: { top: 18 } },
  plugins: {
    legend: { display: false },
    tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.parsed.y}${suffix}` } },
    valueLabels: { format: (v) => `${v}${suffix}` },
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: C.slate, font: { size: 10, weight: '700' } } },
    y: {
      grid: { color: C.grid },
      ticks: { color: C.slate, font: { size: 10 }, callback: (v) => `${v}${suffix}` },
      beginAtZero: true,
      max: yMax,
    },
  },
});

const valueLabels = {
  id: 'valueLabels',
  afterDatasetsDraw(chart, _args, opts) {
    const { ctx } = chart;
    chart.data.datasets.forEach((ds, dsi) => {
      const meta = chart.getDatasetMeta(dsi);
      if (meta.hidden || meta.type !== 'bar') return;
      meta.data.forEach((bar, idx) => {
        const v = ds.data[idx];
        if (v == null) return;
        const text = opts && opts.format ? opts.format(v) : String(v);
        ctx.save();
        ctx.fillStyle = C.ink;
        ctx.font = '700 11px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(text, bar.x, bar.y - 4);
        ctx.restore();
      });
    });
  },
};

/* ---------------------------------------------------------------------------
 * 1.4  - HMIS compatibility. DOUGHNUT with center "76%".
 *        Clean composition story; better than a stacked horizontal bar
 *        when only one row is being shown.
 * ------------------------------------------------------------------------- */
const hmisData = {
  labels: ['Fully', 'Partial', 'Non-compatible'],
  datasets: [
    {
      data: [76, 14, 10],
      backgroundColor: [C.green, C.amber, C.red],
      borderColor: '#fff',
      borderWidth: 3,
      hoverOffset: 8,
    },
  ],
};

const hmisDoughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '68%',
  plugins: {
    legend: { display: false },
    tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` } },
    centerText: { text: '76%', subtext: 'fully compatible' },
  },
};

/* ---------------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------------- */
function PreValidation() {
  return (
    <>
      <div className="krow k4">
        <KCard label="Total claims processed" value="4,812" badgeText="This period" badgeType="b" />
        <KCard label="Doc compliance rate" value="91%" badgeText="On track" badgeType="g" />
        <KCard label="Family admissions flagged" value="238" badgeText="18% of total" badgeType="w" />
        <KCard label="HMIS compatible hospitals" value="76%" badgeText="Target: 80%" badgeType="w" />
      </div>

      <div className="prow pcol2">
        <Panel title="1.1 - Claim documentation (compliance gauges)">
          <div className="dual-gauge-row">
            <div className="dual-gauge">
              <div className="dual-gauge-label">Sequence</div>
              <div className="chart-container" style={{ height: 130 }}>
                <Doughnut data={makeGauge(94, C.green)} options={gaugeOptions('94%')} plugins={[centerText]} />
              </div>
            </div>
            <div className="dual-gauge">
              <div className="dual-gauge-label">Structure</div>
              <div className="chart-container" style={{ height: 130 }}>
                <Doughnut data={makeGauge(89, C.green)} options={gaugeOptions('89%')} plugins={[centerText]} />
              </div>
            </div>
          </div>
          <KeyValueLine label="Out-of-sequence claims" value="6%" badge={{ type: 'r', text: 'Gap' }} />
          <KeyValueLine label="Incomplete structure" value="11%" badge={{ type: 'r', text: 'Gap' }} />
        </Panel>

        <Panel title="1.2 - Family admission outcome">
          <div className="chart-container">
            <Doughnut data={familyAdmitData} options={doughnutOptions()} />
          </div>
          <KeyValueLine label="Total family admissions" value="1,340" />
          <KeyValueLine label="Under investigation" value="74" badge={{ type: 'w', text: 'Open' }} />
        </Panel>
      </div>

      <div className="prow pcol2">
        <Panel title="1.3 - Emergency admission pattern">
          <div className="chart-container">
            <Bar data={emergencyData} options={verticalBarOptions(60, '%')} plugins={[valueLabels]} />
          </div>
          <Legend items={[
            { color: C.green, label: 'Individual 52%' },
            { color: C.blue, label: 'Hospital 31%' },
            { color: C.amber, label: 'PC approval 17%' },
          ]} />
        </Panel>

        <Panel title="1.4 - Software HMIS compatibility">
          <div className="chart-container">
            <Doughnut data={hmisData} options={hmisDoughnutOptions} plugins={[centerText]} />
          </div>
          <Legend items={[
            { color: C.green, label: 'Fully 76%' },
            { color: C.amber, label: 'Partial 14%' },
            { color: C.red, label: 'Non-compatible 10%' },
          ]} />
          <KeyValueLine label="Live integrations" value="38 of 50" />
          <KeyValueLine label="Pending upgrade" value="7 hospitals" badge={{ type: 'w', text: 'Action' }} />
        </Panel>
      </div>
    </>
  );
}

export default PreValidation;
