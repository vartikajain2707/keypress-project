import React from 'react';
import ReactKeypress from './ReactKeypress';
import './A.css';

const A = () => {
  const [isActive, setIsActive] = React.useState(false);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  return (
    <ReactKeypress.Item
      keys="a"
      description="Click A or Press shift a to toggle A"
      onKeyDown={handleToggle}
    >
      <div 
        className={`box ${isActive ? 'active' : ''}`}
        onClick={handleToggle}
      >
        A
      </div>
    </ReactKeypress.Item>
  );
};

export default A;
