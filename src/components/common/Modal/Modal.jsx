import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../../utils/helpers';

export default function Modal({ isOpen, onClose, title, children, className = '' }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  if (!isOpen && !visible) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-start justify-center pt-12 px-4',
        'transition-opacity duration-200',
        isOpen ? 'opacity-100' : 'opacity-0'
      )}
      onClick={handleClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Modal */}
      <div
        className={cn(
          'relative bg-white dark:bg-[#15202b] rounded-2xl shadow-xl w-full max-w-[600px] max-h-[80vh] overflow-hidden',
          'transform transition-all duration-200',
          isOpen ? 'scale-100 translate-y-0' : 'scale-95 -translate-y-4',
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-4 p-4 border-b border-[#E1E8ED] dark:border-[#38444d]">
          <button
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-[#E1E8ED] dark:hover:bg-[#38444d] transition-colors cursor-pointer"
          >
            <X size={20} className="text-[#14171A] dark:text-white" />
          </button>
          {title && <h2 className="text-lg font-bold text-[#14171A] dark:text-white">{title}</h2>}
        </div>

        {/* Body */}
        <div className="overflow-y-auto max-h-[calc(80vh-64px)]">
          {children}
        </div>
      </div>
    </div>
  );
}
