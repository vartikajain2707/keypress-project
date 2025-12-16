import React from 'react';
import { useKeypress } from './ReactKeypress';
import './HelpContainer.css';

const HelpContainer = () => {
  const { shortcuts } = useKeypress();

  return (
    <div className="help-container">
      {shortcuts.map((shortcut) => (
        <div key={shortcut.keys} className="help-item">
          {shortcut.description}
        </div>
      ))}
    </div>
  );
};

export default HelpContainer;
