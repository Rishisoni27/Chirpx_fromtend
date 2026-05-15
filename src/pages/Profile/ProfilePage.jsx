import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Maximize2, Minimize2 } from 'lucide-react';
import UserProfileCard from '../../components/user/UserProfileCard/UserProfileCard';
import ChirpList from '../../components/chirp/ChirpList/ChirpList';
import { useAuth } from '../../context/AuthContext';
import { useChirps } from '../../context/UserContext';
import { useLayout } from '../../context/LayoutContext';

import { cn } from '../../utils/helpers';
import { MOCK_USERS } from '../../utils/constants';

export default function ProfilePage() {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const { chirps } = useChirps();
  const { isExpandedLayout, toggleExpandedLayout } = useLayout();

  const [activeTab, setActiveTab] = useState('Chirps');
  const [loading, setLoading] = useState(true);

  // Use currentUser if no id, or find user by id
  const user = id ? (MOCK_USERS.find(u => u.id === id) || MOCK_USERS[0]) : currentUser;
  const isOwnProfile = !id || id === currentUser?.id;

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id, activeTab]);

  const profileChirps = chirps.filter(c => c.user.id === user?.id);
  const tabs = ['Chirps', 'Replies', 'Media', 'Likes'];

  return (
    <div className="pb-20 md:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#15202b]/80 backdrop-blur-md border-b border-[#E1E8ED] dark:border-[#38444d] flex items-center gap-6 px-4 py-1">
        <button onClick={() => window.history.back()} className="p-2 rounded-full hover:bg-[#E1E8ED] dark:hover:bg-[#38444d] transition-colors cursor-pointer group">
          <ArrowLeft size={20} className="text-[#14171A] dark:text-white group-hover:text-[#1DA1F2]" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-[#14171A] dark:text-white leading-tight">{user?.name}</h1>
          <p className="text-xs text-[#657786]">{profileChirps.length} Chirps</p>
        </div>
        <button
          onClick={toggleExpandedLayout}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#1c2e3f] transition-colors cursor-pointer group ml-auto"
          title={isExpandedLayout ? "Collapse Layout" : "Expand Layout"}
        >
          {isExpandedLayout ? (
            <Minimize2 size={20} className="text-[#1DA1F2]" />
          ) : (
            <Maximize2 size={20} className="text-[#657786] group-hover:text-[#1DA1F2]" />
          )}
        </button>
      </div>

      {user && <UserProfileCard user={user} isOwnProfile={isOwnProfile} />}

      {/* Tabs */}
      <div className="flex border-b border-[#E1E8ED] dark:border-[#38444d] mt-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 px-4 py-4 text-[15px] font-bold text-[#657786] hover:bg-[#F7F9F9] dark:hover:bg-[#1c2732] transition-colors relative cursor-pointer"
          >
            <span className={cn(activeTab === tab && "text-[#14171A] dark:text-white")}>{tab}</span>
            {activeTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#1DA1F2] rounded-full" />
            )}
          </button>
        ))}
      </div>

      <ChirpList chirps={profileChirps} loading={loading} />
    </div>
  );
}
