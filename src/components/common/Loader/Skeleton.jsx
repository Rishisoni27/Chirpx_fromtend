import { cn } from '../../../utils/helpers';

export default function Skeleton({ className, circle = false }) {
  return (
    <div
      className={cn(
        'bg-[#E1E8ED] dark:bg-[#2F3336] animate-pulse',
        circle ? 'rounded-full' : 'rounded-md',
        className
      )}
    />
  );
}
