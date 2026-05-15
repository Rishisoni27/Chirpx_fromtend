import Skeleton from './Skeleton';

export default function ChirpSkeleton() {
  return (
    <div className="flex gap-3 px-4 py-3 border-b border-[#E1E8ED] dark:border-[#38444d]">
      <Skeleton circle className="w-12 h-12 flex-shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="flex items-center gap-2">
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-16 h-4" />
        </div>
        <div className="space-y-2">
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-3/4 h-4" />
        </div>
        <div className="flex justify-between max-w-[425px]">
          <Skeleton className="w-8 h-8" circle />
          <Skeleton className="w-8 h-8" circle />
          <Skeleton className="w-8 h-8" circle />
          <Skeleton className="w-8 h-8" circle />
        </div>
      </div>
    </div>
  );
}
