import React from 'react';
import ReactKeypress from './ReactKeypress';
import './A.css';

const B = () => {
  const [isActive, setIsActive] = React.useState(false);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  return (
    <ReactKeypress.Item
      keys="b"
      description="Click B or Press shift b to toggle B"
      onKeyDown={handleToggle}
    >
      <div 
        className={`box ${isActive ? 'active' : ''}`}
        onClick={handleToggle}
      >
        B
      </div>
    </ReactKeypress.Item>
  );
};

export default B;
