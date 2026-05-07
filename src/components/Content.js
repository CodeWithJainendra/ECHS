import React from 'react';
import '../Content.css';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend as ChartLegend,
  ArcElement,
  RadialLinearScale,
  Filler,
} from 'chart.js';
import PreValidation from './PreValidation';
import LineOfTreatment from './LineOfTreatment';
import Dashboard from './Dashboard';
import HospitalAnalysis from './HospitalAnalysis';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  ChartLegend,
  ArcElement,
  RadialLinearScale,
  Filler
);

function Content({ activeSection }) {
  return (
    <div className="content">
      {activeSection === 's1' && <PreValidation />}
      {activeSection === 's2' && <LineOfTreatment />}
      {activeSection === 's3' && <Dashboard />}
      {activeSection === 's4' && <HospitalAnalysis />}
    </div>
  );
}

export default Content;
