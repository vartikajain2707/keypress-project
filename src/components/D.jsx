import React from 'react';
import ReactKeypress from './ReactKeypress';
import './A.css';

const D = () => {
  const [isActive, setIsActive] = React.useState(false);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  return (
    <ReactKeypress.Item
      keys="d"
      description="Click D or Press shift d to toggle D"
      onKeyDown={handleToggle}
    >
      <div 
        className={`box ${isActive ? 'active' : ''}`}
        onClick={handleToggle}
      >
        D
      </div>
    </ReactKeypress.Item>
  );
};

export default D;
