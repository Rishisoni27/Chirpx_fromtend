import { cn } from '../../../utils/helpers';

const variants = {
  primary: 'bg-[#1DA1F2] text-white hover:bg-[#1a91da] font-bold',
  secondary: 'bg-transparent text-[#1DA1F2] border border-[#1DA1F2] hover:bg-[#e8f5fd] font-bold',
  outline: 'bg-transparent text-[#14171A] border border-[#E1E8ED] hover:bg-[#e8f5fd] hover:border-[#1DA1F2] hover:text-[#1DA1F2]',
  danger: 'bg-red-500 text-white hover:bg-red-600 font-bold',
  ghost: 'bg-transparent text-[#657786] hover:text-[#1DA1F2] hover:bg-[#e8f5fd]',
};

const sizes = {
  sm: 'px-3 py-1 text-sm rounded-full',
  md: 'px-5 py-2 text-sm rounded-full',
  lg: 'px-8 py-3 text-base rounded-full',
  icon: 'p-2 rounded-full',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  fullWidth = false,
  ...props
}) {
  return (
    <button
      className={cn(
        'relative inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1DA1F2] focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        loading && 'text-transparent pointer-events-none',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={cn(
            "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
            (variant === 'secondary' || variant === 'outline' || variant === 'ghost') && "border-[#1DA1F2]/30 border-t-[#1DA1F2]"
          )} />
        </div>
      )}
      <span className={cn("flex items-center gap-2", loading && "invisible")}>
        {children}
      </span>
    </button>
  );
}
