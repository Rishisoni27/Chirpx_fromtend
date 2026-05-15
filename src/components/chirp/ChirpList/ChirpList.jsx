import ChirpCard from '../ChirpCard/ChirpCard';
import ChirpSkeleton from '../../common/Loader/ChirpSkeleton';
import EmptyState from '../../common/EmptyState/EmptyState';
import { Feather } from 'lucide-react';

export default function ChirpList({ chirps, loading = false }) {
  if (loading) {
    return (
      <div className="divide-y divide-[#E1E8ED] dark:divide-[#38444d]">
        {[...Array(5)].map((_, i) => (
          <ChirpSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!chirps || chirps.length === 0) {
    return (
      <EmptyState
        icon={Feather}
        title="Welcome to ChirpX!"
        description="This is the best place to see what’s happening in your world. Find some people to follow now."
        actionLabel="Find people to follow"
        onAction={() => window.location.hash = '/explore'}
      />
    );
  }

  return (
    <div className="divide-y divide-[#E1E8ED] dark:divide-[#38444d]">
      {chirps.map((chirp) => (
        <ChirpCard key={chirp.id} chirp={chirp} />
      ))}
    </div>
  );
}
