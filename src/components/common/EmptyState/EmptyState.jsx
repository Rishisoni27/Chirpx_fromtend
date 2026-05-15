import { cn } from '../../../utils/helpers';
import Button from '../Button/Button';

export default function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction,
  className = "" 
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-6 text-center max-w-[400px] mx-auto", className)}>
      {Icon && (
        <div className="p-4 bg-[#1DA1F2]/10 rounded-full mb-6">
          <Icon size={48} className="text-[#1DA1F2]" />
        </div>
      )}
      <h3 className="text-2xl font-extrabold text-[#14171A] dark:text-white mb-2">{title}</h3>
      <p className="text-[15px] text-[#657786] mb-8 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} size="lg">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
