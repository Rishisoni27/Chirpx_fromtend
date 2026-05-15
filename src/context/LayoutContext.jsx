import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const LayoutContext = createContext(null);

export function LayoutProvider({ children }) {
  const [isExpandedLayout, setIsExpandedLayout] = useState(false);

  // Toggle expanded layout
  const toggleExpandedLayout = useCallback(() => {
    setIsExpandedLayout((prev) => !prev);
  }, []);

  // Set specific layout state
  const setExpandedLayout = useCallback((value) => {
    setIsExpandedLayout(value);
  }, []);

  return (
    <LayoutContext.Provider value={{ isExpandedLayout, toggleExpandedLayout, setExpandedLayout }}>
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const context = useContext(LayoutContext);
  if (!context) throw new Error('useLayout must be used within LayoutProvider');
  return context;
}

export default LayoutContext;
