import React from 'react';
import './App.css';
import ReactKeypress from './components/ReactKeypress';
import A from './components/A';
import B from './components/B';
import C from './components/C';
import D from './components/D';
import ToggleD from './components/ToggleD';
import HelpContainer from './components/HelpContainer';

function App() {
  const [showD, setShowD] = React.useState(true);

  const handleToggleD = () => {
    setShowD(!showD);
  };

  return (
    <ReactKeypress>
      <div className="App">
        <div className="grid-container">
          <A />
          <B />
          <C />
          {showD ? <D /> : <div className="box empty"></div>}
        </div>
        <ToggleD showD={showD} onToggle={handleToggleD} />
        <HelpContainer />
      </div>
    </ReactKeypress>
  );
}

export default App;
