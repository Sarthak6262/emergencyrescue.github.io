const fs = require('fs');
const path = require('path');

const baseDir = 'c:/Users/sarth/OneDrive/Desktop/Emergency Connects/src';

const files = {
  // Triage Components
  'components/triage/TriageBanner.tsx': `import React from 'react';
import { AlertCircle, Clock } from 'lucide-react';
import './TriageBanner.css';

interface TriageBannerProps {
  level: 1 | 2 | 3 | 4 | 5;
  color: 'red' | 'orange' | 'yellow' | 'green' | 'blue';
  protocol: string;
  maxWaitTime: number;
}

export const TriageBanner: React.FC<TriageBannerProps> = ({ level, color, protocol, maxWaitTime }) => {
  const labels = { 1: 'IMMEDIATE', 2: 'EMERGENCY', 3: 'URGENT', 4: 'SEMI-URGENT', 5: 'NON-URGENT' };
  return (
    <div className={\`triage-banner bg-\${color} \${level === 1 ? 'breathe' : ''}\`}>
      <div className="triage-banner-level">
        <span className="level-number">{level}</span>
        <span className="level-label">{labels[level]}</span>
      </div>
      <div className="triage-banner-protocol"><AlertCircle size={20} /><span>Protocol: {protocol}</span></div>
      <div className="triage-banner-wait"><Clock size={20} /><span>Max Wait: {maxWaitTime} mins</span></div>
    </div>
  );
};`,
  'components/triage/TriageBanner.css': `.triage-banner { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem 2rem; border-radius: 16px; color: white; font-weight: 600; box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.18); margin-bottom: 1rem; }
.bg-red { background: linear-gradient(135deg, rgba(239, 68, 68, 0.8), rgba(220, 38, 38, 0.9)); }
.bg-orange { background: linear-gradient(135deg, rgba(249, 115, 22, 0.8), rgba(234, 88, 12, 0.9)); }
.bg-yellow { background: linear-gradient(135deg, rgba(234, 179, 8, 0.8), rgba(202, 138, 4, 0.9)); }
.bg-green { background: linear-gradient(135deg, rgba(34, 197, 94, 0.8), rgba(22, 163, 74, 0.9)); }
.bg-blue { background: linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(37, 99, 235, 0.9)); }
.triage-banner-level { display: flex; align-items: center; gap: 1rem; }
.level-number { font-size: 3rem; line-height: 1; font-weight: 800; background: rgba(255, 255, 255, 0.2); padding: 0.5rem 1rem; border-radius: 12px; }
.level-label { font-size: 1.5rem; letter-spacing: 2px; }
.triage-banner-protocol, .triage-banner-wait { display: flex; align-items: center; gap: 0.5rem; font-size: 1.1rem; background: rgba(0, 0, 0, 0.2); padding: 0.75rem 1.25rem; border-radius: 999px; }
@keyframes breathe { 0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); } 70% { box-shadow: 0 0 0 20px rgba(239, 68, 68, 0); } 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); } }
.breathe { animation: breathe 2s infinite; }`,

  'components/triage/VitalsGrid.tsx': `import React from 'react';
import { Heart, Activity, Thermometer, Wind } from 'lucide-react';
import './VitalsGrid.css';

export const VitalsGrid = ({ vitals }: { vitals: any }) => {
  return (
    <div className="vitals-grid">
      <div className="vital-card status-green">
        <Heart className="vital-icon" />
        <div className="vital-info"><div className="vital-label">Heart Rate</div><div className="vital-val">{vitals?.hr || '--'} <span className="vital-unit">bpm</span></div></div>
      </div>
      <div className="vital-card status-yellow">
        <Activity className="vital-icon" />
        <div className="vital-info"><div className="vital-label">Blood Pressure</div><div className="vital-val">{vitals?.bp || '--'} <span className="vital-unit">mmHg</span></div></div>
      </div>
      <div className="vital-card status-green">
        <Thermometer className="vital-icon" />
        <div className="vital-info"><div className="vital-label">Temperature</div><div className="vital-val">{vitals?.temp || '--'} <span className="vital-unit">°C</span></div></div>
      </div>
      <div className="vital-card status-red">
        <Wind className="vital-icon" />
        <div className="vital-info"><div className="vital-label">SpO2</div><div className="vital-val">{vitals?.spo2 || '--'} <span className="vital-unit">%</span></div></div>
      </div>
    </div>
  );
};`,
  'components/triage/VitalsGrid.css': `.vitals-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
.vital-card { display: flex; align-items: center; gap: 1rem; padding: 1.5rem; border-radius: 16px; background: rgba(30, 41, 59, 0.7); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1); color: white; transition: transform 0.2s; }
.vital-card:hover { transform: translateY(-2px); }
.vital-icon { width: 32px; height: 32px; opacity: 0.8; }
.vital-label { font-size: 0.875rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }
.vital-val { font-size: 1.5rem; font-weight: 700; margin-top: 0.25rem; }
.vital-unit { font-size: 1rem; font-weight: 400; color: #94a3b8; }
.status-green { border-left: 4px solid #22c55e; }
.status-yellow { border-left: 4px solid #eab308; }
.status-red { border-left: 4px solid #ef4444; }`,

  'components/triage/RiskScoreGauge.tsx': `import React, { useEffect, useState } from 'react';
import './RiskScoreGauge.css';

export const RiskScoreGauge = ({ score, category, animated = true }: { score: number, category: string, animated?: boolean }) => {
  const [fill, setFill] = useState(0);
  useEffect(() => { if (animated) { setTimeout(() => setFill(score), 100); } else { setFill(score); } }, [score, animated]);
  const radius = 60; const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (fill / 100) * circumference;
  
  const getColor = () => {
    switch(category) { case 'critical': return '#ef4444'; case 'high': return '#f97316'; case 'moderate': return '#eab308'; default: return '#22c55e'; }
  };

  return (
    <div className="risk-gauge-container">
      <svg className="risk-gauge" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} className="gauge-bg" />
        <circle cx="70" cy="70" r={radius} className="gauge-fill" style={{ stroke: getColor(), strokeDasharray: circumference, strokeDashoffset, transition: 'stroke-dashoffset 1s ease-out' }} />
      </svg>
      <div className="gauge-content">
        <div className="gauge-score">{fill}</div>
        <div className="gauge-category" style={{ color: getColor() }}>{category.toUpperCase()}</div>
      </div>
    </div>
  );
};`,
  'components/triage/RiskScoreGauge.css': `.risk-gauge-container { position: relative; width: 140px; height: 140px; display: flex; justify-content: center; align-items: center; }
.risk-gauge { width: 100%; height: 100%; transform: rotate(-90deg); position: absolute; }
.gauge-bg { fill: none; stroke: rgba(255, 255, 255, 0.1); stroke-width: 12; }
.gauge-fill { fill: none; stroke-width: 12; stroke-linecap: round; }
.gauge-content { text-align: center; z-index: 1; }
.gauge-score { font-size: 2.5rem; font-weight: 800; color: white; line-height: 1; }
.gauge-category { font-size: 0.75rem; font-weight: 700; letter-spacing: 1px; margin-top: 0.25rem; }`,

  'components/triage/RiskFactorList.tsx': `import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import './RiskFactorList.css';

export const RiskFactorList = ({ factors }: { factors: any[] }) => {
  const sorted = [...factors].sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
  return (
    <div className="risk-factor-list">
      {sorted.map((f, i) => (
        <div key={i} className="risk-factor-item">
          <div className="factor-header">
            <span className="factor-name">{f.name}</span>
            {f.value > 0 ? <ArrowUp size={16} className="text-red-500" /> : <ArrowDown size={16} className="text-green-500" />}
          </div>
          <div className="factor-bar-bg">
            <div className={\`factor-bar \${f.value > 0 ? 'bg-red-500' : 'bg-green-500'}\`} style={{ width: \`\${Math.abs(f.value)}%\` }} />
          </div>
        </div>
      ))}
    </div>
  );
};`,
  'components/triage/RiskFactorList.css': `.risk-factor-list { display: flex; flex-direction: column; gap: 1rem; background: rgba(30, 41, 59, 0.5); padding: 1.5rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); }
.risk-factor-item { display: flex; flex-direction: column; gap: 0.5rem; }
.factor-header { display: flex; justify-content: space-between; align-items: center; color: #e2e8f0; font-size: 0.875rem; font-weight: 500; }
.factor-bar-bg { width: 100%; height: 6px; background: rgba(255, 255, 255, 0.1); border-radius: 99px; overflow: hidden; }
.factor-bar { height: 100%; border-radius: 99px; transition: width 0.5s ease; }
.text-red-500 { color: #ef4444; } .text-green-500 { color: #22c55e; } .bg-red-500 { background: #ef4444; } .bg-green-500 { background: #22c55e; }`,

  'components/triage/PatientCard.tsx': `import React from 'react';
import './PatientCard.css';

export const PatientCard = ({ patient, encounter, onClick }: { patient: any, encounter: any, onClick?: () => void }) => {
  const isRed = encounter.triageColor === 'red';
  return (
    <div className={\`patient-card stripe-\${encounter.triageColor} \${isRed ? 'card-breathe' : ''}\`} onClick={onClick}>
      <div className="pc-avatar">{patient.name.charAt(0)}</div>
      <div className="pc-details">
        <div className="pc-name">{patient.name} <span className="pc-age">{patient.age}y</span></div>
        <div className="pc-mrn">MRN: {patient.mrn}</div>
        <div className="pc-cc">{encounter.chiefComplaint}</div>
      </div>
      <div className="pc-stats">
        <div className="pc-wait">{encounter.waitTime}m</div>
        {encounter.aiRisk && <div className="pc-badge">Risk {encounter.aiRisk}</div>}
      </div>
    </div>
  );
};`,
  'components/triage/PatientCard.css': `.patient-card { display: flex; align-items: center; gap: 1rem; padding: 1rem; background: rgba(30, 41, 59, 0.8); border-radius: 12px; cursor: pointer; transition: all 0.2s; border: 1px solid rgba(255, 255, 255, 0.05); }
.patient-card:hover { background: rgba(51, 65, 85, 0.9); transform: translateX(4px); }
.stripe-red { border-left: 6px solid #ef4444; } .stripe-orange { border-left: 6px solid #f97316; } .stripe-yellow { border-left: 6px solid #eab308; } .stripe-green { border-left: 6px solid #22c55e; } .stripe-blue { border-left: 6px solid #3b82f6; }
.pc-avatar { width: 48px; height: 48px; border-radius: 50%; background: #475569; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; font-weight: 700; color: white; }
.pc-details { flex: 1; }
.pc-name { font-weight: 600; color: white; font-size: 1.1rem; }
.pc-age { color: #94a3b8; font-size: 0.9rem; font-weight: 400; }
.pc-mrn { color: #64748b; font-size: 0.8rem; margin-top: 0.1rem; }
.pc-cc { color: #cbd5e1; font-size: 0.9rem; margin-top: 0.25rem; font-style: italic; }
.pc-stats { display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem; }
.pc-wait { font-weight: 700; color: white; font-size: 1.2rem; }
.pc-badge { background: rgba(239, 68, 68, 0.2); color: #fca5a5; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
@keyframes cardBreathe { 0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.2); } 50% { box-shadow: 0 0 15px 0 rgba(239, 68, 68, 0.4); } 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.2); } }
.card-breathe { animation: cardBreathe 2s infinite; }`,

  'components/triage/PriorityQueue.tsx': `import React from 'react';
import { PatientCard } from './PatientCard';
import './PriorityQueue.css';

export const PriorityQueue = ({ encounters }: { encounters: any[] }) => {
  const sorted = [...encounters].sort((a, b) => a.triageLevel - b.triageLevel);
  const grouped = sorted.reduce((acc, enc) => {
    (acc[enc.triageColor] = acc[enc.triageColor] || []).push(enc);
    return acc;
  }, {} as Record<string, any[]>);

  const colors = ['red', 'orange', 'yellow', 'green', 'blue'];
  
  return (
    <div className="priority-queue">
      {colors.map(color => grouped[color] && (
        <div key={color} className="queue-section">
          <div className={\`queue-header header-\${color}\`}>
            <h3>Level {grouped[color][0].triageLevel} - {color.toUpperCase()}</h3>
            <span className="queue-count">{grouped[color].length} Patients</span>
          </div>
          <div className="queue-list">
            {grouped[color].map(enc => <PatientCard key={enc.id} patient={enc.patient} encounter={enc} />)}
          </div>
        </div>
      ))}
    </div>
  );
};`,
  'components/triage/PriorityQueue.css': `.priority-queue { display: flex; flex-direction: column; gap: 2rem; }
.queue-section { display: flex; flex-direction: column; gap: 1rem; }
.queue-header { display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.5rem; border-bottom: 2px solid rgba(255, 255, 255, 0.1); }
.queue-header h3 { margin: 0; font-size: 1.25rem; font-weight: 700; color: white; text-transform: uppercase; }
.queue-count { background: rgba(255, 255, 255, 0.1); padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.875rem; color: #cbd5e1; font-weight: 600; }
.header-red h3 { color: #ef4444; } .header-orange h3 { color: #f97316; } .header-yellow h3 { color: #eab308; } .header-green h3 { color: #22c55e; } .header-blue h3 { color: #3b82f6; }
.queue-list { display: flex; flex-direction: column; gap: 0.75rem; }`,

  'components/triage/GCSCalculator.tsx': `import React, { useState } from 'react';
import './GCSCalculator.css';

export const GCSCalculator = () => {
  const [eye, setEye] = useState(4);
  const [verbal, setVerbal] = useState(5);
  const [motor, setMotor] = useState(6);
  
  const total = eye + verbal + motor;
  const severity = total <= 8 ? 'severe' : total <= 12 ? 'moderate' : 'mild';
  
  return (
    <div className="gcs-calculator">
      <div className={\`gcs-total bg-\${severity}\`}>
        <div className="gcs-score-value">{total}</div>
        <div className="gcs-score-label">GCS Total - {severity.toUpperCase()}</div>
      </div>
      
      {/* Simplify options for brevity in this Premium UI */}
      <div className="gcs-group">
        <h4>Eye Response (1-4)</h4>
        <div className="gcs-options">
          {[1,2,3,4].map(v => <button key={v} className={eye === v ? 'active' : ''} onClick={() => setEye(v)}>{v}</button>)}
        </div>
      </div>
      <div className="gcs-group">
        <h4>Verbal Response (1-5)</h4>
        <div className="gcs-options">
          {[1,2,3,4,5].map(v => <button key={v} className={verbal === v ? 'active' : ''} onClick={() => setVerbal(v)}>{v}</button>)}
        </div>
      </div>
      <div className="gcs-group">
        <h4>Motor Response (1-6)</h4>
        <div className="gcs-options">
          {[1,2,3,4,5,6].map(v => <button key={v} className={motor === v ? 'active' : ''} onClick={() => setMotor(v)}>{v}</button>)}
        </div>
      </div>
    </div>
  );
};`,
  'components/triage/GCSCalculator.css': `.gcs-calculator { display: flex; flex-direction: column; gap: 1.5rem; background: rgba(30, 41, 59, 0.6); padding: 2rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); }
.gcs-total { display: flex; flex-direction: column; align-items: center; padding: 1.5rem; border-radius: 12px; color: white; }
.gcs-score-value { font-size: 3rem; font-weight: 800; line-height: 1; }
.gcs-score-label { font-size: 1rem; font-weight: 600; letter-spacing: 1px; margin-top: 0.5rem; }
.bg-severe { background: rgba(239, 68, 68, 0.8); } .bg-moderate { background: rgba(234, 179, 8, 0.8); } .bg-mild { background: rgba(34, 197, 94, 0.8); }
.gcs-group h4 { color: #e2e8f0; margin-bottom: 0.75rem; font-size: 1rem; }
.gcs-options { display: flex; gap: 0.5rem; }
.gcs-options button { flex: 1; padding: 0.75rem; border-radius: 8px; background: rgba(15, 23, 42, 0.5); border: 1px solid rgba(255, 255, 255, 0.1); color: #cbd5e1; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.gcs-options button:hover { background: rgba(255, 255, 255, 0.1); }
.gcs-options button.active { background: #3b82f6; color: white; border-color: #60a5fa; }`,

  'components/triage/PainScale.tsx': `import React, { useState } from 'react';
import './PainScale.css';

export const PainScale = () => {
  const [pain, setPain] = useState(0);
  const emojis = ['😊','🙂','😐','😕','😟','😥','😢','😭','😖','😫','😱'];
  
  return (
    <div className="pain-scale-container">
      <div className="pain-display">
        <span className="pain-number">{pain}</span>
        <span className="pain-emoji">{emojis[pain]}</span>
      </div>
      <input type="range" min="0" max="10" value={pain} onChange={(e) => setPain(parseInt(e.target.value))} className="pain-slider" style={{ background: \`linear-gradient(to right, #22c55e, #eab308, #ef4444)\` }} />
      <div className="pain-labels"><span>No Pain</span><span>Worst Possible</span></div>
    </div>
  );
};`,
  'components/triage/PainScale.css': `.pain-scale-container { display: flex; flex-direction: column; gap: 1.5rem; background: rgba(30, 41, 59, 0.6); padding: 2rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); }
.pain-display { display: flex; justify-content: center; align-items: center; gap: 1rem; }
.pain-number { font-size: 4rem; font-weight: 800; color: white; line-height: 1; }
.pain-emoji { font-size: 4rem; line-height: 1; }
.pain-slider { -webkit-appearance: none; width: 100%; height: 12px; border-radius: 6px; outline: none; }
.pain-slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 24px; height: 24px; border-radius: 50%; background: white; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.5); }
.pain-labels { display: flex; justify-content: space-between; color: #94a3b8; font-size: 0.875rem; font-weight: 600; text-transform: uppercase; }`,

  // Maps Pages
  'pages/maps/DiseaseMapPage.tsx': `import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './DiseaseMapPage.css';

export const DiseaseMapPage = () => {
  return (
    <div className="map-page">
      <div className="map-stats-bar">
        <div className="stat-item"><div className="stat-value">1,245</div><div className="stat-label">Total Reports</div></div>
        <div className="stat-item"><div className="stat-value text-red">892</div><div className="stat-label">Confirmed</div></div>
        <div className="stat-item"><div className="stat-value text-yellow">353</div><div className="stat-label">Suspected</div></div>
      </div>
      <div className="map-container-wrapper">
        <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          <CircleMarker center={[28.6139, 77.2090]} radius={15} pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.6 }}>
            <Popup>Dengue - Severe (45 cases)</Popup>
          </CircleMarker>
        </MapContainer>
      </div>
    </div>
  );
};`,
  'pages/maps/DiseaseMapPage.css': `.map-page { display: flex; flex-direction: column; height: 100%; gap: 1rem; }
.map-stats-bar { display: flex; gap: 2rem; background: rgba(30, 41, 59, 0.8); padding: 1rem 2rem; border-radius: 12px; backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1); }
.stat-item { display: flex; flex-direction: column; }
.stat-value { font-size: 1.5rem; font-weight: 800; color: white; }
.stat-label { font-size: 0.875rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }
.text-red { color: #ef4444; } .text-yellow { color: #eab308; }
.map-container-wrapper { flex: 1; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.1); }`,

  'pages/maps/FacilityMapPage.tsx': `import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export const FacilityMapPage = () => {
  return (
    <div style={{ height: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
      <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
      </MapContainer>
    </div>
  );
};`,

  // Inventory Pages
  'pages/inventory/InventoryDashboardPage.tsx': `import React from 'react';
import { Package, AlertTriangle, Clock, DollarSign } from 'lucide-react';
import './InventoryDashboardPage.css';

export const InventoryDashboardPage = () => {
  return (
    <div className="inventory-dashboard">
      <div className="stats-row">
        <div className="stat-card"><Package className="text-blue-500" /><div><h3>Total Items</h3><p>1,248</p></div></div>
        <div className="stat-card border-red"><AlertTriangle className="text-red-500" /><div><h3>Low Stock</h3><p className="text-red-500">24</p></div></div>
        <div className="stat-card border-orange"><Clock className="text-orange-500" /><div><h3>Expiring Soon</h3><p className="text-orange-500">12</p></div></div>
        <div className="stat-card"><DollarSign className="text-green-500" /><div><h3>Total Value</h3><p>$45,230</p></div></div>
      </div>
      
      <div className="inventory-table-container">
        <div className="table-header">
          <h2>Inventory List</h2>
          <div className="table-actions">
            <input type="text" placeholder="Search..." className="search-input" />
            <button className="btn-primary">Add Item</button>
          </div>
        </div>
        <table className="data-table">
          <thead><tr><th>Name</th><th>Category</th><th>Current Stock</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Paracetamol 500mg</td><td>Medicine</td><td><div className="stock-bar"><div className="stock-fill bg-green-500" style={{width: '80%'}}></div></div> 800/1000</td><td><span className="badge badge-green">In Stock</span></td></tr>
            <tr><td>Amoxicillin</td><td>Antibiotic</td><td><div className="stock-bar"><div className="stock-fill bg-red-500" style={{width: '10%'}}></div></div> 50/500</td><td><span className="badge badge-red">Critical</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};`,
  'pages/inventory/InventoryDashboardPage.css': `.inventory-dashboard { display: flex; flex-direction: column; gap: 2rem; }
.stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; }
.stat-card { display: flex; align-items: center; gap: 1.5rem; background: rgba(30, 41, 59, 0.7); padding: 1.5rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); }
.stat-card h3 { color: #94a3b8; font-size: 0.875rem; text-transform: uppercase; margin: 0; }
.stat-card p { color: white; font-size: 1.75rem; font-weight: 700; margin: 0; }
.border-red { border-left: 4px solid #ef4444; } .border-orange { border-left: 4px solid #f97316; }
.inventory-table-container { background: rgba(30, 41, 59, 0.5); border-radius: 16px; padding: 1.5rem; border: 1px solid rgba(255, 255, 255, 0.1); }
.table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.table-header h2 { color: white; margin: 0; }
.table-actions { display: flex; gap: 1rem; }
.search-input { background: rgba(15, 23, 42, 0.5); border: 1px solid rgba(255, 255, 255, 0.2); color: white; padding: 0.5rem 1rem; border-radius: 8px; outline: none; }
.btn-primary { background: #3b82f6; color: white; border: none; padding: 0.5rem 1.25rem; border-radius: 8px; font-weight: 600; cursor: pointer; }
.data-table { width: 100%; border-collapse: collapse; color: #e2e8f0; }
.data-table th { text-align: left; padding: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.1); color: #94a3b8; font-weight: 600; }
.data-table td { padding: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
.stock-bar { width: 100px; height: 6px; background: rgba(255, 255, 255, 0.1); border-radius: 3px; display: inline-block; margin-right: 0.5rem; overflow: hidden; }
.stock-fill { height: 100%; }
.badge { padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.75rem; font-weight: 600; }
.badge-green { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
.badge-red { background: rgba(239, 68, 68, 0.2); color: #f87171; }`,

  'pages/inventory/MedicineDetailPage.tsx': `import React from 'react';
import { Activity, Package, Truck, FileText } from 'lucide-react';
import './MedicineDetailPage.css';

export const MedicineDetailPage = () => {
  return (
    <div className="medicine-detail">
      <div className="med-header-card">
        <div className="med-info">
          <h1>Paracetamol 500mg</h1>
          <p className="generic-name">Acetaminophen</p>
          <div className="med-tags"><span className="tag">Analgesic</span><span className="tag">SKU: MED-001</span></div>
        </div>
        <div className="med-actions">
          <button className="btn-secondary">Adjust Stock</button>
          <button className="btn-primary">Reorder</button>
        </div>
      </div>
      
      <div className="stock-visual-card">
        <h3>Current Stock Level</h3>
        <div className="large-progress">
          <div className="progress-fill" style={{ width: '80%' }}></div>
        </div>
        <div className="stock-labels"><span>Min: 200</span><span className="current">800 Units</span><span>Max: 1000</span></div>
      </div>
    </div>
  );
};`,
  'pages/inventory/MedicineDetailPage.css': `.medicine-detail { display: flex; flex-direction: column; gap: 1.5rem; }
.med-header-card, .stock-visual-card { background: rgba(30, 41, 59, 0.7); padding: 2rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); }
.med-header-card { display: flex; justify-content: space-between; align-items: flex-start; }
.med-info h1 { margin: 0 0 0.5rem 0; color: white; font-size: 2rem; }
.generic-name { color: #94a3b8; font-size: 1.1rem; margin: 0 0 1rem 0; font-style: italic; }
.med-tags { display: flex; gap: 0.5rem; }
.tag { background: rgba(255, 255, 255, 0.1); color: #cbd5e1; padding: 0.25rem 0.75rem; border-radius: 4px; font-size: 0.875rem; }
.med-actions { display: flex; gap: 1rem; }
.btn-secondary { background: rgba(255, 255, 255, 0.1); color: white; border: 1px solid rgba(255, 255, 255, 0.2); padding: 0.5rem 1.25rem; border-radius: 8px; font-weight: 600; cursor: pointer; }
.stock-visual-card h3 { color: white; margin: 0 0 1.5rem 0; }
.large-progress { width: 100%; height: 24px; background: rgba(15, 23, 42, 0.6); border-radius: 12px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.05); }
.progress-fill { height: 100%; background: linear-gradient(90deg, #22c55e, #10b981); border-radius: 12px; }
.stock-labels { display: flex; justify-content: space-between; margin-top: 1rem; color: #94a3b8; font-weight: 500; }
.current { color: white; font-size: 1.25rem; font-weight: 700; }`,

  'pages/inventory/DemandForecastPage.tsx': `import React from 'react';
import './DemandForecastPage.css';

export const DemandForecastPage = () => {
  return (
    <div className="demand-forecast">
      <div className="forecast-header">
        <h2>Demand Forecasting</h2>
        <select className="med-selector"><option>Paracetamol 500mg</option><option>Amoxicillin</option></select>
      </div>
      <div className="forecast-stats">
        <div className="f-stat"><div className="f-val">145 / day</div><div className="f-label">Avg Consumption</div></div>
        <div className="f-stat border-orange"><div className="f-val text-orange-500">5 Days</div><div className="f-label">Until Stockout</div></div>
        <div className="f-stat"><div className="f-val">Oct 12, 2026</div><div className="f-label">Recommended Reorder</div></div>
      </div>
      <div className="alert-card">
        <h3>Critical Stockout Warning</h3>
        <p>Current stock will deplete before the standard 7-day lead time. Expedited order recommended.</p>
      </div>
    </div>
  );
};`,
  'pages/inventory/DemandForecastPage.css': `.demand-forecast { display: flex; flex-direction: column; gap: 2rem; }
.forecast-header { display: flex; justify-content: space-between; align-items: center; }
.forecast-header h2 { color: white; margin: 0; }
.med-selector { background: rgba(15, 23, 42, 0.8); color: white; border: 1px solid rgba(255, 255, 255, 0.2); padding: 0.5rem 1rem; border-radius: 8px; outline: none; }
.forecast-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.f-stat { background: rgba(30, 41, 59, 0.7); padding: 1.5rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); }
.f-val { font-size: 1.5rem; font-weight: 800; color: white; margin-bottom: 0.25rem; }
.f-label { color: #94a3b8; font-size: 0.875rem; text-transform: uppercase; }
.alert-card { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #ef4444; }
.alert-card h3 { color: #f87171; margin: 0 0 0.5rem 0; }
.alert-card p { color: #fca5a5; margin: 0; }`,

  // Admin Pages
  'pages/admin/AdminDashboardPage.tsx': `import React from 'react';
import { Database, RefreshCw, Users, HardDrive } from 'lucide-react';
import './AdminDashboardPage.css';

export const AdminDashboardPage = () => {
  return (
    <div className="admin-dashboard">
      <div className="system-health">
        <div className="health-card"><Database className="text-blue-400" /><div><h4>Database</h4><span className="status-ok">Online</span></div></div>
        <div className="health-card"><RefreshCw className="text-green-400" /><div><h4>Sync Status</h4><span className="status-ok">Synced</span></div></div>
        <div className="health-card"><Users className="text-purple-400" /><div><h4>Active Users</h4><span className="status-text">42</span></div></div>
        <div className="health-card"><HardDrive className="text-orange-400" /><div><h4>Storage</h4><span className="status-text">45% Used</span></div></div>
      </div>
      <div className="quick-actions">
        <button className="btn-action">Manage Users</button>
        <button className="btn-action">View Audit Log</button>
        <button className="btn-action">System Settings</button>
      </div>
    </div>
  );
};`,
  'pages/admin/AdminDashboardPage.css': `.admin-dashboard { display: flex; flex-direction: column; gap: 2rem; }
.system-health { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.health-card { display: flex; align-items: center; gap: 1rem; background: rgba(30, 41, 59, 0.7); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); }
.health-card h4 { margin: 0 0 0.25rem 0; color: #94a3b8; font-size: 0.875rem; text-transform: uppercase; }
.status-ok { color: #4ade80; font-weight: 600; } .status-text { color: white; font-weight: 600; }
.quick-actions { display: flex; gap: 1rem; }
.btn-action { flex: 1; background: rgba(59, 130, 246, 0.1); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3); padding: 1rem; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.btn-action:hover { background: rgba(59, 130, 246, 0.2); transform: translateY(-2px); }`,

  'pages/admin/UserManagementPage.tsx': `import React from 'react';
import './UserManagementPage.css';

export const UserManagementPage = () => {
  return (
    <div className="user-management">
      <div className="page-header"><h2>User Management</h2><button className="btn-primary">Add User</button></div>
      <table className="admin-table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          <tr><td>Dr. Sarah Jenkins</td><td>sarah.j@auratriage.com</td><td><span className="role-badge role-doctor">Doctor</span></td><td><span className="status-dot active"></span> Active</td><td><button className="btn-link">Edit</button></td></tr>
          <tr><td>Mark Owens</td><td>mark.o@auratriage.com</td><td><span className="role-badge role-admin">Admin</span></td><td><span className="status-dot active"></span> Active</td><td><button className="btn-link">Edit</button></td></tr>
        </tbody>
      </table>
    </div>
  );
};`,
  'pages/admin/UserManagementPage.css': `.user-management { display: flex; flex-direction: column; gap: 1.5rem; background: rgba(30, 41, 59, 0.5); padding: 1.5rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); }
.page-header { display: flex; justify-content: space-between; align-items: center; } .page-header h2 { color: white; margin: 0; }
.admin-table { width: 100%; border-collapse: collapse; color: #e2e8f0; }
.admin-table th { text-align: left; padding: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.1); color: #94a3b8; }
.admin-table td { padding: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
.role-badge { padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.75rem; font-weight: 600; }
.role-doctor { background: rgba(59, 130, 246, 0.2); color: #60a5fa; } .role-admin { background: rgba(168, 85, 247, 0.2); color: #c084fc; }
.status-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 0.5rem; } .status-dot.active { background: #22c55e; }
.btn-link { background: none; border: none; color: #60a5fa; cursor: pointer; font-weight: 500; } .btn-link:hover { text-decoration: underline; }`,

  'pages/admin/AuditLogPage.tsx': `import React from 'react';
import './AuditLogPage.css';

export const AuditLogPage = () => {
  return (
    <div className="audit-log">
      <h2>Audit Trail</h2>
      <div className="filters"><input type="text" placeholder="Filter by user or action..." className="search-input" /></div>
      <table className="admin-table">
        <thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Resource</th></tr></thead>
        <tbody>
          <tr><td>2026-07-24 14:32:10</td><td>Dr. Sarah Jenkins</td><td>UPDATE_TRIAGE</td><td>Encounter #8842</td></tr>
          <tr><td>2026-07-24 14:30:05</td><td>System</td><td>SYNC_INVENTORY</td><td>Inventory</td></tr>
        </tbody>
      </table>
    </div>
  );
};`,
  'pages/admin/AuditLogPage.css': `.audit-log { display: flex; flex-direction: column; gap: 1.5rem; background: rgba(30, 41, 59, 0.5); padding: 1.5rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); }
.audit-log h2 { color: white; margin: 0; }
.filters { margin-bottom: 1rem; }`,

  // Notifications Page
  'pages/notifications/NotificationCenterPage.tsx': `import React from 'react';
import { Bell, AlertTriangle, CheckCircle } from 'lucide-react';
import './NotificationCenterPage.css';

export const NotificationCenterPage = () => {
  return (
    <div className="notification-center">
      <div className="nc-header"><h2>Notifications</h2><button className="btn-secondary">Mark All Read</button></div>
      <div className="nc-tabs"><span className="nc-tab active">All</span><span className="nc-tab">Unread</span><span className="nc-tab">Critical</span></div>
      <div className="nc-list">
        <div className="notif-card unread critical">
          <div className="notif-icon"><AlertTriangle size={20} /></div>
          <div className="notif-content"><h4>Mass Casualty Alert</h4><p>Incoming multi-vehicle accident. ETA 5 mins. Prepare Trauma Bay 1 & 2.</p><span className="notif-time">2 mins ago</span></div>
        </div>
        <div className="notif-card read">
          <div className="notif-icon"><CheckCircle size={20} /></div>
          <div className="notif-content"><h4>Inventory Restocked</h4><p>Paracetamol 500mg has been restocked successfully.</p><span className="notif-time">1 hour ago</span></div>
        </div>
      </div>
    </div>
  );
};`,
  'pages/notifications/NotificationCenterPage.css': `.notification-center { display: flex; flex-direction: column; gap: 1.5rem; max-width: 800px; margin: 0 auto; }
.nc-header { display: flex; justify-content: space-between; align-items: center; } .nc-header h2 { color: white; margin: 0; }
.nc-tabs { display: flex; gap: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 0.5rem; }
.nc-tab { color: #94a3b8; font-weight: 600; cursor: pointer; padding: 0.5rem 1rem; } .nc-tab.active { color: white; border-bottom: 2px solid #3b82f6; }
.nc-list { display: flex; flex-direction: column; gap: 1rem; }
.notif-card { display: flex; gap: 1rem; padding: 1.5rem; background: rgba(30, 41, 59, 0.6); border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.05); }
.notif-card.unread { background: rgba(30, 41, 59, 0.9); border-left: 4px solid #3b82f6; }
.notif-card.critical { border-left: 4px solid #ef4444; } .notif-card.critical .notif-icon { color: #ef4444; }
.notif-icon { color: #60a5fa; padding-top: 0.25rem; }
.notif-content h4 { margin: 0 0 0.25rem 0; color: white; font-size: 1.1rem; }
.notif-content p { margin: 0 0 0.5rem 0; color: #cbd5e1; font-size: 0.95rem; }
.notif-time { color: #64748b; font-size: 0.8rem; }`,

  // Reports Page
  'pages/reports/ReportBuilderPage.tsx': `import React from 'react';
import { FileBarChart, Download } from 'lucide-react';
import './ReportBuilderPage.css';

export const ReportBuilderPage = () => {
  return (
    <div className="report-builder">
      <h2>Report Builder</h2>
      <div className="report-types">
        <div className="rt-card active"><FileBarChart /><span>Triage Summary</span></div>
        <div className="rt-card"><FileBarChart /><span>Inventory Status</span></div>
        <div className="rt-card"><FileBarChart /><span>Patient Volume</span></div>
      </div>
      <div className="report-actions">
        <input type="date" className="date-picker" /> <span style={{color:'white'}}>to</span> <input type="date" className="date-picker" />
        <button className="btn-primary">Generate Report</button>
      </div>
      <div className="report-preview">
        <div className="preview-placeholder">Report preview will appear here</div>
        <button className="btn-secondary"><Download size={16} /> Export PDF</button>
      </div>
    </div>
  );
};`,
  'pages/reports/ReportBuilderPage.css': `.report-builder { display: flex; flex-direction: column; gap: 2rem; }
.report-builder h2 { color: white; margin: 0; }
.report-types { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
.rt-card { display: flex; flex-direction: column; align-items: center; gap: 1rem; padding: 2rem; background: rgba(30, 41, 59, 0.5); border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.1); color: #94a3b8; cursor: pointer; transition: all 0.2s; }
.rt-card:hover { background: rgba(30, 41, 59, 0.8); }
.rt-card.active { background: rgba(59, 130, 246, 0.1); border-color: #3b82f6; color: white; }
.report-actions { display: flex; align-items: center; gap: 1rem; }
.date-picker { background: rgba(15, 23, 42, 0.8); color: white; border: 1px solid rgba(255, 255, 255, 0.2); padding: 0.5rem 1rem; border-radius: 8px; color-scheme: dark; }
.report-preview { margin-top: 2rem; padding: 3rem; background: rgba(15, 23, 42, 0.5); border: 2px dashed rgba(255, 255, 255, 0.1); border-radius: 16px; text-align: center; }
.preview-placeholder { color: #64748b; margin-bottom: 1.5rem; }`,

  // Profile Page
  'pages/profile/ProfilePage.tsx': `import React from 'react';
import './ProfilePage.css';

export const ProfilePage = () => {
  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">SJ</div>
        <div className="profile-title">
          <h2>Dr. Sarah Jenkins</h2>
          <span className="role-badge role-doctor">Chief Medical Officer</span>
        </div>
      </div>
      <div className="profile-form">
        <div className="form-group"><label>Full Name</label><input type="text" value="Dr. Sarah Jenkins" readOnly /></div>
        <div className="form-group"><label>Email Address</label><input type="email" value="sarah.j@auratriage.com" readOnly /></div>
        <div className="form-group"><label>Phone Number</label><input type="tel" defaultValue="+1 (555) 123-4567" /></div>
        <div className="form-group"><label>Facility</label><input type="text" value="Central City Hospital" readOnly /></div>
        
        <h3>Preferences</h3>
        <div className="form-group"><label>Default Triage Protocol</label><select><option>ESI (Emergency Severity Index)</option><option>CTAS</option></select></div>
        
        <button className="btn-primary mt-4">Save Changes</button>
      </div>
    </div>
  );
};`,
  'pages/profile/ProfilePage.css': `.profile-page { display: flex; flex-direction: column; gap: 2rem; max-width: 600px; margin: 0 auto; background: rgba(30, 41, 59, 0.6); padding: 2.5rem; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); }
.profile-header { display: flex; align-items: center; gap: 2rem; border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 2rem; }
.profile-avatar { width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, #3b82f6, #8b5cf6); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: 700; color: white; }
.profile-title h2 { color: white; margin: 0 0 0.5rem 0; font-size: 1.75rem; }
.profile-form { display: flex; flex-direction: column; gap: 1.25rem; }
.profile-form h3 { color: white; margin: 1rem 0 0 0; font-size: 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem; }
.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-group label { color: #94a3b8; font-size: 0.875rem; font-weight: 500; }
.form-group input, .form-group select { background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); color: white; padding: 0.75rem 1rem; border-radius: 8px; outline: none; }
.form-group input[readonly] { opacity: 0.7; cursor: not-allowed; }
.mt-4 { margin-top: 1rem; }`
};

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(baseDir, filepath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, content);
  console.log('Created:', fullPath);
});
