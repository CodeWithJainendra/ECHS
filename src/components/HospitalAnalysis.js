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
import { Line, Bar, Doughnut } from 'react-chartjs-2';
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
 * Palette + shared options
 * ------------------------------------------------------------------------- */
const C = {
  blue: '#2563eb',  blueLight: '#60a5fa',
  green: '#16a34a', greenLight: '#86efac',
  amber: '#f59e0b', amberLight: '#fcd34d',
  red: '#dc2626',   redLight: '#fca5a5',
  indigo: '#4f46e5',
  purple: '#8e6bd8',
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
 * 4.1  - Revenue charge trend Hospital vs RC.
 *        STACKED AREA LINE - same canvas shows totals AND composition;
 *        smoother than two thin lines that overlap.
 * ------------------------------------------------------------------------- */
const revenueTrend = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    {
      label: 'Hospital',
      data: [30, 32, 34, 36, 34, 36],
      borderColor: C.green,
      backgroundColor: 'rgba(22, 163, 74, 0.35)',
      borderWidth: 2,
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      pointBackgroundColor: C.green,
    },
    {
      label: 'RC',
      data: [6, 5.8, 6.2, 5.5, 6.4, 6.8],
      borderColor: C.purple,
      backgroundColor: 'rgba(142, 107, 216, 0.35)',
      borderWidth: 2,
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      pointBackgroundColor: C.purple,
    },
  ],
};

const stackedAreaOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: { legend: { display: false }, tooltip },
  scales: {
    x: { grid: { display: false }, ticks: { color: C.slate, font: { size: 10, weight: '600' } } },
    y: {
      stacked: true,
      grid: { color: C.grid },
      ticks: { color: C.slate, font: { size: 10 }, callback: (v) => `₹${v}L` },
      beginAtZero: true,
    },
  },
};

/* ---------------------------------------------------------------------------
 * 4.2  - IP/OP volume monthly.
 *        STACKED BARS - the total per month becomes a single tall bar so
 *        seasonality reads clearly, while the Inpatient/Outpatient split
 *        is preserved inside.
 * ------------------------------------------------------------------------- */
const ipopData = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    {
      label: 'Inpatient',
      data: [820, 860, 790, 910, 880, 950],
      backgroundColor: C.blue,
      stack: 'v',
      borderRadius: { topLeft: 4, topRight: 4 },
      barThickness: 22,
    },
    {
      label: 'Outpatient',
      data: [260, 280, 240, 290, 270, 295],
      backgroundColor: C.blueLight,
      stack: 'v',
      borderRadius: 4,
      barThickness: 22,
    },
  ],
};

const ipopOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: { legend: { display: false }, tooltip },
  scales: {
    x: { stacked: true, grid: { display: false }, ticks: { color: C.slate, font: { size: 10, weight: '600' } } },
    y: { stacked: true, grid: { color: C.grid }, ticks: { color: C.slate, font: { size: 10 } } },
  },
};

/* ---------------------------------------------------------------------------
 * 4.3  - Per capita expenditure vs target.
 *        AREA LINE with target reference line - threshold violation pops.
 * ------------------------------------------------------------------------- */
const perCapitaData = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    {
      label: 'Actual',
      data: [7800, 8100, 8200, 8400, 8650, 8840],
      borderColor: C.red,
      backgroundColor: (ctx) => {
        const { chart } = ctx;
        if (!chart.chartArea) return 'rgba(220, 38, 38, 0.12)';
        const g = chart.ctx.createLinearGradient(0, chart.chartArea.top, 0, chart.chartArea.bottom);
        g.addColorStop(0, 'rgba(220, 38, 38, 0.32)');
        g.addColorStop(1, 'rgba(220, 38, 38, 0.02)');
        return g;
      },
      tension: 0.4,
      fill: true,
      borderWidth: 3,
      pointRadius: 4,
      pointBackgroundColor: '#fff',
      pointBorderColor: C.red,
      pointBorderWidth: 2,
    },
    {
      label: 'Target',
      data: [8000, 8000, 8000, 8000, 8000, 8000],
      borderColor: C.slate,
      borderDash: [5, 4],
      borderWidth: 1.5,
      pointRadius: 0,
      fill: false,
    },
  ],
};

const perCapitaOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      ...tooltip,
      callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString()}` },
    },
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: C.slate, font: { size: 10, weight: '600' } } },
    y: {
      grid: { color: C.grid },
      ticks: { color: C.slate, font: { size: 10 }, callback: (v) => `₹${(v / 1000).toFixed(1)}k` },
      beginAtZero: false,
      suggestedMin: 7400,
    },
  },
};

/* ---------------------------------------------------------------------------
 * 4.4  - Emergency admission % by hospital.
 *        VERTICAL BAR sorted descending with threshold colours.
 *        Short labels (Hospital A/B/...) read fine vertically and you get
 *        a clear ranked column comparison.
 * ------------------------------------------------------------------------- */
const emergencyByHospital = {
  labels: ['Hospital D', 'Hospital A', 'Hospital B', 'Hospital C', 'RC Centre'],
  datasets: [
    {
      label: 'Emergency %',
      data: [25, 22, 15, 12, 9],
      backgroundColor: [C.red, C.red, C.amber, C.green, C.green],
      borderRadius: 6,
      maxBarThickness: 50,
      borderSkipped: false,
    },
  ],
};

const emergencyOptions = {
  responsive: true,
  maintainAspectRatio: false,
  layout: { padding: { top: 18 } },
  plugins: {
    legend: { display: false },
    tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.parsed.y}%` } },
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
      max: 30,
    },
  },
};

// value-label plugin (local copy)
const valueLabels = {
  id: 'valueLabels',
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    const horizontal = chart.config.options.indexAxis === 'y';
    chart.data.datasets.forEach((ds, dsi) => {
      const meta = chart.getDatasetMeta(dsi);
      if (meta.hidden || meta.type !== 'bar') return;
      meta.data.forEach((bar, idx) => {
        const v = ds.data[idx];
        if (v == null) return;
        ctx.save();
        ctx.fillStyle = C.ink;
        ctx.font = '700 11px system-ui, -apple-system, sans-serif';
        if (horizontal) {
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${v}%`, bar.x + 6, bar.y);
        } else {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(`${v}%`, bar.x, bar.y - 4);
        }
        ctx.restore();
      });
    });
  },
};

/* ---------------------------------------------------------------------------
 * 4.5  - Pharma camp valid vs flagged.
 *        HALF-DOUGHNUT GAUGE - reads as a "compliance gauge", much more
 *        intuitive than a circular doughnut for valid/flagged status.
 * ------------------------------------------------------------------------- */
const pharmaGaugeData = {
  labels: ['Valid', 'Flagged'],
  datasets: [
    {
      data: [76, 24],
      backgroundColor: [C.green, C.red],
      borderColor: '#fff',
      borderWidth: 2,
      circumference: 180,
      rotation: 270,
    },
  ],
};

const gaugeCenter = {
  id: 'gaugeCenter',
  afterDatasetsDraw(chart, _args, opts) {
    const { ctx, chartArea } = chart;
    const cx = (chartArea.left + chartArea.right) / 2;
    const cy = chartArea.bottom - 6;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = C.ink;
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(opts?.text || '76%', cx, cy);
    if (opts?.subtext) {
      ctx.fillStyle = C.slate;
      ctx.font = '600 10px system-ui';
      ctx.fillText(opts.subtext, cx, cy + 14);
    }
    ctx.restore();
  },
};

/* ---------------------------------------------------------------------------
 * 4.6  - Deductions reasons.
 *        PARETO HORIZONTAL BAR (sorted desc) - the classic "80/20" pattern
 *        for root-cause/categorical-cause analysis.
 * ------------------------------------------------------------------------- */
const deductionsData = {
  labels: ['Excess stay billed', 'Procedure not performed', 'Pharma over-billing', 'ICU misclassification', 'Missing documentation'],
  datasets: [
    {
      label: '% of deductions',
      data: [31, 24, 20, 14, 11],
      backgroundColor: [C.red, C.red, C.amber, C.amber, C.slate],
      borderRadius: 6,
      barThickness: 16,
    },
  ],
};

const deductionsOptions = {
  indexAxis: 'y',
  responsive: true,
  maintainAspectRatio: false,
  layout: { padding: { right: 32 } },
  plugins: {
    legend: { display: false },
    tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.parsed.x}%` } },
  },
  scales: {
    x: { grid: { color: C.grid }, ticks: { color: C.slate, font: { size: 10 }, callback: (v) => `${v}%` }, max: 40 },
    y: { grid: { display: false }, ticks: { color: '#1f2937', font: { size: 10, weight: '700' } } },
  },
};

/* ---------------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------------- */
function HospitalAnalysis() {
  return (
    <>
      <div className="krow k4">
        <KCard label="Total revenue charged" value="₹42.6L" badgeText="+6% QoQ" badgeType="g" />
        <KCard label="IP : OP ratio" value="3.2:1" badgeText="Watch" badgeType="w" />
        <KCard label="Per capita expenditure" value="₹8,840" badgeText="+10% over target" badgeType="r" />
        <KCard label="Emergency admission %" value="18%" badgeText="Normal range" badgeType="g" />
      </div>

      <div className="prow pcol2">
        <Panel title="4.1 - Revenue trend (Hospital vs RC, stacked area)">
          <div className="chart-container">
            <Line data={revenueTrend} options={stackedAreaOptions} />
          </div>
          <Legend items={[
            { color: C.green, label: 'Hospital' },
            { color: C.purple, label: 'RC' },
          ]} />
        </Panel>

        <Panel title="4.2 - IP / OP volume (stacked monthly)">
          <div className="chart-container">
            <Bar data={ipopData} options={ipopOptions} />
          </div>
          <Legend items={[
            { color: C.blue, label: 'Inpatient' },
            { color: C.blueLight, label: 'Outpatient' },
          ]} />
        </Panel>
      </div>

      <div className="prow pcol2">
        <Panel title="4.3 - Per capita expenditure vs target">
          <div className="chart-container">
            <Line data={perCapitaData} options={perCapitaOptions} />
          </div>
          <Legend items={[
            { color: C.red, label: 'Actual' },
            { color: C.slate, label: 'Target ₹8,000' },
          ]} />
        </Panel>

        <Panel title="4.4 - Emergency admission % by hospital (ranked)">
          <div className="chart-container">
            <Bar data={emergencyByHospital} options={emergencyOptions} plugins={[valueLabels]} />
          </div>
        </Panel>
      </div>

      <div className="prow pcol2">
        <Panel title="4.5 - Pharma camp - validity gauge">
          <div className="chart-container">
            <Doughnut
              data={pharmaGaugeData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                  legend: { display: false },
                  tooltip: { ...tooltip, callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` } },
                  gaugeCenter: { text: '76%', subtext: 'Valid' },
                },
              }}
              plugins={[gaugeCenter]}
            />
          </div>
          <Legend items={[
            { color: C.green, label: 'Valid 76% (241)' },
            { color: C.red, label: 'Flagged 24% (77)' },
          ]} />
          <KeyValueLine label="Total claims" value="318" />
          <KeyValueLine label="Avg pharma camp bill" value="₹4,820" badge={{ type: 'w', text: 'High' }} />
        </Panel>

        <Panel title="4.6 - Deductions - reason Pareto">
          <div className="chart-container">
            <Bar data={deductionsData} options={deductionsOptions} plugins={[valueLabels]} />
          </div>
          <KeyValueLine label="Total deductions" value="₹3.1L" badge={{ type: 'r', text: '7.2%' }} />
          <KeyValueLine label="Disputed deductions" value="42" badge={{ type: 'w', text: '11%' }} />
        </Panel>
      </div>
    </>
  );
}

export default HospitalAnalysis;
