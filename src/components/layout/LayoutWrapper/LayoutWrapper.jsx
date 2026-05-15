import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import RightPanel from '../RightPanel/RightPanel';
import MobileNav from '../Navbar/MobileNav';
import Modal from '../../common/Modal/Modal';
import ChirpComposer from '../../chirp/ChirpComposer/ChirpComposer';
import { useLayout } from '../../../context/LayoutContext';
import { cn } from '../../../utils/helpers';

export default function LayoutWrapper() {
  const [composeOpen, setComposeOpen] = useState(false);
  const { isExpandedLayout } = useLayout();

  return (
    <div className="min-h-screen bg-white dark:bg-[#15202b] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto flex justify-center">
        {/* Left Sidebar */}
        <div 
          className={cn(
            "hidden md:block flex-shrink-0 transition-all duration-300 ease-in-out",
            isExpandedLayout ? "w-[72px] xl:w-[275px]" : "w-[72px]"
          )}
        >
          <Sidebar onCompose={() => setComposeOpen(true)} />
        </div>

        {/* Main Content */}
        <main 
          className={cn(
            "flex-1 min-w-0 border-x border-[#E1E8ED] dark:border-[#38444d] min-h-screen transition-all duration-300 ease-in-out",
            "max-w-[600px]"
          )}
        >
          <Outlet />
        </main>

        {/* Right Panel */}
        <div 
          className={cn(
            "hidden lg:block flex-shrink-0 transition-all duration-300 ease-in-out overflow-hidden bg-white dark:bg-[#15202b]",
            isExpandedLayout ? "w-[350px] opacity-100 border-l border-[#E1E8ED] dark:border-[#38444d]" : "w-0 opacity-0"
          )}
        >
          <RightPanel />
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <MobileNav onCompose={() => setComposeOpen(true)} />

      {/* Compose Modal */}
      <Modal isOpen={composeOpen} onClose={() => setComposeOpen(false)} title="Create a new chirp">
        <div className="p-4">
          <ChirpComposer onSuccess={() => setComposeOpen(false)} />
        </div>
      </Modal>
    </div>
  );
}
