import { useState, useEffect } from 'react';
import { LogOut, X } from 'lucide-react';
import { cn } from '../../../utils/helpers';
import Avatar from '../Avatar/Avatar';
import Button from '../Button/Button';

export default function LogoutModal({ isOpen, onClose, onConfirm, user }) {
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
        'fixed inset-0 z-[100] flex items-center justify-center p-4',
        'transition-all duration-300 ease-out',
        isOpen ? 'opacity-100 backdrop-blur-md' : 'opacity-0 backdrop-blur-0 pointer-events-none'
      )}
      onClick={handleClose}
    >
      {/* Backdrop overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Modal Container */}
      <div
        className={cn(
          'relative w-full max-w-[400px] bg-white dark:bg-[#15202b] rounded-[2rem] shadow-2xl overflow-hidden',
          'transform transition-all duration-300 cubic-bezier(0.34, 1.56, 0.64, 1)',
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-4'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 flex flex-col items-center text-center">
          {/* Header Icon/Close */}
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>

          {/* User Profile Info */}
          <div className="mb-6 relative">
            <div className="p-1 bg-gradient-to-tr from-[#1DA1F2] to-purple-500 rounded-full">
              <Avatar name={user?.name} size="xl" className="border-4 border-white dark:border-[#15202b]" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-red-500 p-2 rounded-full border-2 border-white dark:border-[#15202b]">
              <LogOut size={16} className="text-white" />
            </div>
          </div>

          <h2 className="text-2xl font-black text-[#14171A] dark:text-white mb-2">
            Log out of ChirpX?
          </h2>
          
          <p className="text-[#657786] dark:text-[#8899A6] mb-8 leading-relaxed">
            You can always log back in at any time. Are you sure you want to end your session, <span className="font-bold text-[#14171A] dark:text-white">@{user?.handle}</span>?
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 w-full">
            <Button
              variant="danger"
              size="lg"
              fullWidth
              onClick={onConfirm}
              className="!rounded-full font-bold h-12 text-[16px] shadow-lg shadow-red-500/20"
            >
              Log out
            </Button>
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={handleClose}
              className="!rounded-full font-bold h-12 text-[16px] border-gray-200 dark:border-[#38444d] hover:bg-gray-50 dark:hover:bg-[#1c2e3f]"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
