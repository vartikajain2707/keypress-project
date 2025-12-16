import React from 'react';
import './ToggleD.css';

const ToggleD = ({ showD, onToggle }) => {
  return (
    <button className="toggle-button" onClick={onToggle}>
      {showD ? 'Unmount D' : 'Mount D'}
    </button>
  );
};

export default ToggleD;
