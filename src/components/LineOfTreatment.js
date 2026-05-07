import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Tooltip,
  Legend as ChartLegend,
} from 'chart.js';
import { Line, Bar, Doughnut, PolarArea } from 'react-chartjs-2';
import { KCard, Panel, KeyValueLine, Legend } from './Utils';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Tooltip,
  ChartLegend
);

/* ---------------------------------------------------------------------------
 * Palette
 * ------------------------------------------------------------------------- */
const C = {
  blue: '#2563eb',     blueLight: '#60a5fa',
  green: '#16a34a',    greenLight: '#4ade80',
  amber: '#f59e0b',    amberLight: '#fbbf24',
  red: '#dc2626',      redLight: '#f87171',
  indigo: '#4f46e5',   indigoLight: '#818cf8',
  slate: '#475569',    slateLight: '#94a3b8',
  ink: '#0f172a',
  grid: '#e5e9f0',
};

const tooltip = {
  enabled: true,
  backgroundColor: '#0f172a',
  titleColor: '#fff',
  bodyColor: '#e2e8f0',
  padding: 8,
  cornerRadius: 6,
  titleFont: { size: 11, weight: '600' },
  bodyFont: { size: 11 },
  displayColors: true,
  boxWidth: 8,
  boxHeight: 8,
};

const baseAxes = (extra = {}) => ({
  responsive: true,
  maintainAspectRatio: false,
  layout: { padding: { top: 18, right: 8, bottom: 0, left: 4 } },
  plugins: { legend: { display: false }, tooltip },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: C.slate, font: { size: 10, weight: '600' } },
    },
    y: {
      grid: { color: C.grid },
      ticks: { color: C.slate, font: { size: 10, weight: '500' } },
      beginAtZero: true,
    },
  },
  ...extra,
});

// Inline plugin: draws value labels on bars
const valueLabels = {
  id: 'valueLabels',
  afterDatasetsDraw(chart, _args, opts) {
    const { ctx } = chart;
    const horizontal = chart.config.options.indexAxis === 'y';
    chart.data.datasets.forEach((ds, dsi) => {
      const meta = chart.getDatasetMeta(dsi);
      if (meta.hidden || meta.type !== 'bar') return;
      meta.data.forEach((bar, idx) => {
        const value = ds.data[idx];
        if (value == null) return;
        const text = opts && opts.format ? opts.format(value) : String(value);
        ctx.save();
        ctx.fillStyle = (opts && opts.color) || C.ink;
        ctx.font = '700 11px system-ui, -apple-system, sans-serif';
        if (horizontal) {
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, bar.x + 6, bar.y);
        } else {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(text, bar.x, bar.y - 4);
        }
        ctx.restore();
      });
    });
  },
};

const centerText = {
  id: 'centerText',
  afterDatasetsDraw(chart, _args, opts) {
    if (!opts || !opts.text) return;
    const { ctx, chartArea } = chart;
    const cx = (chartArea.left + chartArea.right) / 2;
    const cy = (chartArea.top + chartArea.bottom) / 2;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = C.ink;
    ctx.font = '800 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(opts.text, cx, cy - 4);
    if (opts.subtext) {
      ctx.fillStyle = C.slate;
      ctx.font = '500 10px system-ui';
      ctx.fillText(opts.subtext, cx, cy + 14);
    }
    ctx.restore();
  },
};

/* ---------------------------------------------------------------------------
 * 2.1  - Repeat investigations.
 *        SMOOTH AREA LINE with target reference - already a great fit for
 *        time series; kept but tightened with a softer gradient.
 * ------------------------------------------------------------------------- */
const repeatInvestigations = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    {
      label: 'Cases',
      data: [520, 580, 610, 590, 640, 623],
      borderColor: C.blue,
      backgroundColor: (ctx) => {
        const { chart } = ctx;
        if (!chart.chartArea) return 'rgba(37,99,235,0.18)';
        const g = chart.ctx.createLinearGradient(0, chart.chartArea.top, 0, chart.chartArea.bottom);
        g.addColorStop(0, 'rgba(37,99,235,0.35)');
        g.addColorStop(1, 'rgba(37,99,235,0.02)');
        return g;
      },
      fill: true,
      tension: 0.4,
      borderWidth: 3,
      pointBackgroundColor: '#fff',
      pointBorderColor: C.blue,
      pointBorderWidth: 2.5,
      pointRadius: 4.5,
    },
    {
      label: 'Target',
      data: [500, 500, 500, 500, 500, 500],
      borderColor: C.slateLight,
      borderDash: [5, 4],
      borderWidth: 1.5,
      pointRadius: 0,
      fill: false,
    },
  ],
};

/* ---------------------------------------------------------------------------
 * 2.2  - Excess antibiotics by hospital type.
 *        VERTICAL BAR with per-bar gradient (4 short labels read perfectly
 *        as vertical columns - faster to scan than horizontal here).
 * ------------------------------------------------------------------------- */
const vGradientPerBar = (lights, darks) => (ctx) => {
  const { chart, dataIndex } = ctx;
  const dark = darks[dataIndex] || darks[0];
  const light = lights[dataIndex] || lights[0];
  if (!chart.chartArea) return dark;
  const g = chart.ctx.createLinearGradient(0, chart.chartArea.top, 0, chart.chartArea.bottom);
  g.addColorStop(0, light);
  g.addColorStop(1, dark);
  return g;
};

const antibioticsData = {
  labels: ['Private', 'RC centres', 'Govt', 'Clinics'],
  datasets: [
    {
      label: 'Excess %',
      data: [34, 22, 18, 12],
      backgroundColor: vGradientPerBar(
        [C.redLight, C.amberLight, C.amberLight, C.greenLight],
        [C.red, C.amber, C.amber, C.green]
      ),
      borderRadius: 6,
      maxBarThickness: 56,
      borderSkipped: false,
    },
  ],
};

const antibioticsOptions = {
  responsive: true,
  maintainAspectRatio: false,
  layout: { padding: { top: 18 } },
  plugins: {
    legend: { display: false },
    tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.parsed.y}%` } },
    valueLabels: { format: (v) => `${v}%` },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: C.slate, font: { size: 10, weight: '700' } },
    },
    y: {
      grid: { color: C.grid },
      ticks: { color: C.slate, font: { size: 10 }, callback: (v) => `${v}%` },
      beginAtZero: true,
      max: 42,
    },
  },
};

/* ---------------------------------------------------------------------------
 * 2.3  - Diagnosis vs bill amount.
 *        STACKED HORIZONTAL BAR (100% stacked).
 *        Ek hi row me aligned vs excess split clearly dikhta hai - much
 *        more compact than grouped vertical bars.
 * ------------------------------------------------------------------------- */
const diagBillData = {
  labels: ['Investigations', 'Procedures', 'Stay', 'ICU time'],
  datasets: [
    {
      label: 'Diagnosis aligned',
      data: [62, 48, 39, 56],
      backgroundColor: C.green,
      borderRadius: { topLeft: 4, bottomLeft: 4 },
      stack: 'b',
      barThickness: 22,
    },
    {
      label: 'Excess billed',
      data: [38, 52, 61, 44],
      backgroundColor: C.red,
      borderRadius: { topRight: 4, bottomRight: 4 },
      stack: 'b',
      barThickness: 22,
    },
  ],
};

const diagBillOptions = {
  indexAxis: 'y',
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      ...tooltip,
      callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.x}%` },
    },
  },
  scales: {
    x: {
      stacked: true,
      grid: { color: C.grid },
      ticks: { color: C.slate, font: { size: 10 }, callback: (v) => `${v}%` },
      max: 100,
    },
    y: {
      stacked: true,
      grid: { display: false },
      ticks: { color: '#1f2937', font: { size: 11, weight: '700' } },
    },
  },
};

/* ---------------------------------------------------------------------------
 * 2.4a - Unlisted approval status.
 *        POLAR AREA - radius varies with magnitude so the dominant bucket
 *        ('Obtained 87') visually outweighs the rest.
 * ------------------------------------------------------------------------- */
const unlistedData = {
  labels: ['Obtained', 'Missing', 'Not reqd', 'Wrong code'],
  datasets: [
    {
      data: [87, 34, 45, 22],
      backgroundColor: [
        'rgba(22, 163, 74, 0.78)',
        'rgba(220, 38, 38, 0.78)',
        'rgba(245, 158, 11, 0.78)',
        'rgba(79, 70, 229, 0.78)',
      ],
      borderColor: '#fff',
      borderWidth: 2,
    },
  ],
};

const polarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: true, position: 'bottom', labels: { boxWidth: 10, font: { size: 10 }, color: '#344054' } },
    tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed} cases` } },
  },
  scales: {
    r: {
      grid: { color: C.grid },
      angleLines: { color: C.grid },
      ticks: { display: false },
    },
  },
};

/* ---------------------------------------------------------------------------
 * 2.4b - Unlisted breakdown (% share). Doughnut with center total - keeps
 *        the share-of-total story (which polar can mask).
 * ------------------------------------------------------------------------- */
const unlistedShare = {
  labels: ['Valid', 'Missing', 'Not reqd', 'Wrong code'],
  datasets: [
    {
      data: [46, 18, 24, 12],
      backgroundColor: [C.green, C.red, C.amber, C.indigo],
      borderColor: '#fff',
      borderWidth: 3,
      hoverOffset: 8,
    },
  ],
};

/* ---------------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------------- */
function LineOfTreatment() {
  return (
    <>
      <div className="krow k4">
        <KCard label="Repeat investigations" value="623" badgeText="21% of total" badgeType="w" />
        <KCard label="Excess antibiotic cases" value="214" badgeText="28% rate" badgeType="r" />
        <KCard label="Diagnosis-bill mismatch" value="49%" badgeText="Avg across 4" badgeType="r" />
        <KCard label="Unlisted without approval" value="34" badgeText="Flag" badgeType="r" />
      </div>

      <div className="prow pcol2">
        <Panel title="2.1 - Repeat investigations (monthly trend)">
          <div className="chart-container">
            <Line
              data={repeatInvestigations}
              options={baseAxes({
                scales: {
                  x: { grid: { display: false }, ticks: { color: C.slate, font: { size: 10, weight: '600' } } },
                  y: {
                    grid: { color: C.grid },
                    ticks: { color: C.slate, font: { size: 10 } },
                    beginAtZero: false,
                    suggestedMin: 480,
                  },
                },
              })}
            />
          </div>
          <Legend items={[
            { color: C.blue, label: 'Monthly cases' },
            { color: C.slateLight, label: 'Target (500)' },
          ]} />
        </Panel>

        <Panel title="2.2 - Excess antibiotics by hospital type">
          <div className="chart-container">
            <Bar data={antibioticsData} options={antibioticsOptions} plugins={[valueLabels]} />
          </div>
          <KeyValueLine label="Avg excess days/case" value="3.1 days" badge={{ type: 'r', text: 'High' }} />
        </Panel>
      </div>

      <Panel title="2.3 - Diagnosis vs bill amount (aligned vs excess)">
        <div className="chart-container-large">
          <Bar data={diagBillData} options={diagBillOptions} />
        </div>
        <Legend items={[
          { color: C.green, label: 'Diagnosis aligned' },
          { color: C.red, label: 'Excess billed' },
        ]} />
      </Panel>

      <div className="prow pcol2">
        <Panel title="2.4 - Unlisted approval status">
          <div className="chart-container">
            <PolarArea data={unlistedData} options={polarOptions} />
          </div>
        </Panel>

        <Panel title="Unlisted - share of breakdown">
          <div className="chart-container">
            <Doughnut
              data={unlistedShare}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: '62%',
                plugins: {
                  legend: { display: false },
                  tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` } },
                  centerText: { text: '100%', subtext: 'Total' },
                },
              }}
              plugins={[centerText]}
            />
          </div>
          <Legend items={[
            { color: C.green, label: 'Valid 46%' },
            { color: C.red, label: 'Missing 18%' },
            { color: C.amber, label: 'Not reqd 24%' },
            { color: C.indigo, label: 'Wrong code 12%' },
          ]} />
        </Panel>
      </div>
    </>
  );
}

export default LineOfTreatment;
