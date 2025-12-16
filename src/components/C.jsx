import React from 'react';
import ReactKeypress from './ReactKeypress';
import './A.css';

const C = () => {
  const [isActive, setIsActive] = React.useState(false);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  return (
    <ReactKeypress.Item
      keys="c"
      description="Click C or Press shift c to toggle C"
      onKeyDown={handleToggle}
    >
      <div 
        className={`box ${isActive ? 'active' : ''}`}
        onClick={handleToggle}
      >
        C
      </div>
    </ReactKeypress.Item>
  );
};

export default C;
