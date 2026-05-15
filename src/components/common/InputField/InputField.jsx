import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../../utils/helpers';

export default function InputField({
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  className = '',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-[#14171A] dark:text-[#8899a6] mb-1.5">{label}</label>
      )}
      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={cn(
            'w-full px-4 py-3 rounded-lg border border-[#E1E8ED] bg-white text-[#14171A] text-sm placeholder-[#657786] transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-[#1DA1F2] focus:border-[#1DA1F2]',
            error && 'border-red-400 focus:ring-red-400 focus:border-red-400',
            'dark:bg-[#15202b] dark:border-[#38444d] dark:text-white dark:placeholder-[#8899a6]',
            isPassword && 'pr-12',
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-[#657786] hover:text-[#1DA1F2] transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
