export default function Loader({ size = 'md', className = '' }) {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizeMap[size]} border-3 border-[#E1E8ED] border-t-[#1DA1F2] rounded-full animate-spin`}
      />
    </div>
  );
}
