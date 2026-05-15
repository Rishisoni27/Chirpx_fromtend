import { useNotifications } from '../../../context/NotificationContext';
import { cn } from '../../../utils/helpers';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

const colorMap = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  info: 'bg-[#1DA1F2]',
};

function Toast({ toast, onDismiss }) {
  const Icon = iconMap[toast.type] || Info;

  return (
    <div
      className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-lg text-white text-sm shadow-xl min-w-[280px] max-w-[400px] transform transition-all duration-300 animate-slide-in-right',
        colorMap[toast.type] || colorMap.info
      )}
    >
      <Icon size={18} />
      <span className="flex-1">{toast.message}</span>
      <button onClick={() => onDismiss(toast.id)} className="p-0.5 hover:opacity-80 cursor-pointer">
        <X size={16} />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts } = useNotifications();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 items-end">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={() => {}} />
      ))}
    </div>
  );
}
