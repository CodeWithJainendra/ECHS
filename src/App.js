import React, { useState } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';

function App() {
  const [activeSection, setActiveSection] = useState('s3');

  return (
    <Dashboard
      activeSection={activeSection}
      onSectionChange={setActiveSection}
    />
  );
}

export default App;
