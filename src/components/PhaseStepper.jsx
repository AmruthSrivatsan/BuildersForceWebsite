import React from 'react';
import { NavLink } from 'react-router-dom';

const PHASES = [
  { num: '01', label: 'Discover', path: '/discover' },
  { num: '02', label: 'Build', path: '/build' },
  { num: '03', label: 'Operate', path: '/operate' },
];

export default function PhaseStepper() {
  return (
    <div className="phase-stepper-wrap">
      <nav className="phase-stepper" aria-label="AI delivery lifecycle">
        {PHASES.map((phase, idx) => (
          <React.Fragment key={phase.path}>
            <NavLink
              to={phase.path}
              className={({ isActive }) => `phase-step ${isActive ? 'is-active' : ''}`}
            >
              <span className="phase-step-num">{phase.num}</span>
              <span className="phase-step-label">{phase.label}</span>
            </NavLink>
            {idx < PHASES.length - 1 && <span className="phase-step-connector" aria-hidden="true" />}
          </React.Fragment>
        ))}
      </nav>
    </div>
  );
}
