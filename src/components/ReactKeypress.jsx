import React, { useEffect, useContext, createContext } from 'react';

const KeypressContext = createContext(null);

const ReactKeypress = ({ children }) => {
  const [shortcuts, setShortcuts] = React.useState([]);
  const listenerRef = React.useRef(null);

  useEffect(() => {
    if (window.keypress && !listenerRef.current) {
      listenerRef.current = new window.keypress.Listener();
    }

    return () => {
      if (listenerRef.current) {
        listenerRef.current.reset();
      }
    };
  }, []);

  const registerShortcut = (shortcut) => {
    setShortcuts((prev) => {
      if (prev.some((s) => s.keys === shortcut.keys)) {
        return prev;
      }
      return [...prev, shortcut];
    });
  };

  const unregisterShortcut = (keys) => {
    setShortcuts((prev) => prev.filter((s) => s.keys !== keys));
  };

  const contextValue = {
    registerShortcut,
    unregisterShortcut,
    shortcuts,
    listener: listenerRef.current,
  };

  return (
    <KeypressContext.Provider value={contextValue}>
      {children}
    </KeypressContext.Provider>
  );
};

const ReactKeypressItem = ({ keys, description, onKeyDown, onKeyUp, children }) => {
  const context = useContext(KeypressContext);
  const registeredRef = React.useRef(false);

  useEffect(() => {
    if (!context) return;

    if (!registeredRef.current) {
      context.registerShortcut({ keys, description });
      registeredRef.current = true;
    }

    if (context.listener) {
      context.listener.simple_combo(keys, onKeyDown || (() => {}));
    }

    return () => {
      if (context.listener) {
        context.listener.unregister_combo(keys);
      }
      context.unregisterShortcut(keys);
      registeredRef.current = false;
    };
  }, [keys, description, onKeyDown, onKeyUp, context]);

  return <>{children}</>;
};

ReactKeypress.Item = ReactKeypressItem;

export const useKeypress = () => {
  const context = useContext(KeypressContext);
  if (!context) {
    throw new Error('useKeypress must be used within ReactKeypress');
  }
  return context;
};

export default ReactKeypress;
