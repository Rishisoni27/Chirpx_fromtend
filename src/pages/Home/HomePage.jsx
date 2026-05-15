import { useState, useEffect } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import ChirpComposer from '../../components/chirp/ChirpComposer/ChirpComposer';
import ChirpList from '../../components/chirp/ChirpList/ChirpList';
import { useChirps } from '../../context/UserContext';
import { useLayout } from '../../context/LayoutContext';

export default function HomePage() {
  const { chirps } = useChirps();
  const { isExpandedLayout, toggleExpandedLayout, setExpandedLayout } = useLayout();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Default to collapsed on Home page
    setExpandedLayout(false);
    
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, [setExpandedLayout]);

  return (
    <div className="pb-20 md:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#15202b]/80 backdrop-blur-md border-b border-[#E1E8ED] dark:border-[#38444d] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-[#14171A] dark:text-white">Home</h1>
        </div>
        
        <button
          onClick={toggleExpandedLayout}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#1c2e3f] transition-colors cursor-pointer group"
          title={isExpandedLayout ? "Collapse Layout" : "Expand Layout"}
        >
          {isExpandedLayout ? (
            <Minimize2 size={20} className="text-[#1DA1F2]" />
          ) : (
            <Maximize2 size={20} className="text-[#657786] group-hover:text-[#1DA1F2]" />
          )}
        </button>
      </div>

      {/* Composer - only on desktop */}
      <div className="hidden md:block">
        <ChirpComposer />
      </div>

      {/* Feed */}
      <ChirpList chirps={chirps} loading={loading} />
    </div>
  );
}
