import { Search, Settings, MoreHorizontal } from 'lucide-react';
import { cn } from '../../../utils/helpers';
import { useState } from 'react';
import { TRENDS, SUGGESTED_USERS } from '../../../utils/constants';
import Avatar from '../../common/Avatar/Avatar';
import Button from '../../common/Button/Button';

export default function RightPanel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [followedUsers, setFollowedUsers] = useState({});

  const toggleFollow = (userId) => {
    setFollowedUsers((prev) => ({ ...prev, [userId]: !prev[userId] }));
  };

  return (
    <aside className="sticky top-0 h-screen overflow-y-auto py-3 pl-6 pr-4 w-[350px] hidden lg:block">
      {/* Search Bar */}
      <div className="relative mb-4">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#657786]" />
        <input
          type="text"
          placeholder="Search ChirpX"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-2.5 rounded-full bg-[#EFF3F4] dark:bg-[#202327] text-[#14171A] dark:text-white text-sm placeholder-[#657786] focus:outline-none focus:ring-2 focus:ring-[#1DA1F2] focus:bg-white dark:focus:bg-[#15202b] transition-all border border-transparent focus:border-[#1DA1F2]"
        />
      </div>

      {/* Trends */}
      <div className="bg-[#F7F9F9] dark:bg-[#1E2732] rounded-2xl border border-transparent dark:border-[#38444d] overflow-hidden mb-4">
        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <h2 className="text-xl font-extrabold text-[#14171A] dark:text-white">Trends for you</h2>
          <button className="p-2 rounded-full hover:bg-[#E1E8ED] dark:hover:bg-[#38444d] transition-colors cursor-pointer group">
            <Settings size={18} className="text-[#657786] group-hover:text-[#1DA1F2]" />
          </button>
        </div>
        {TRENDS.map((trend, i) => (
          <button
            key={i}
            className="w-full text-left px-4 py-3 hover:bg-[#EFF3F4] dark:hover:bg-[#38444d]/30 transition-colors cursor-pointer border-t border-transparent"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[13px] text-[#657786]">{i + 1} · Trending</p>
                <p className="text-[15px] font-bold text-[#14171A] dark:text-white mt-0.5">{trend.tag}</p>
                <p className="text-[13px] text-[#657786] mt-0.5">{trend.chirps} Chirps</p>
              </div>
              <MoreHorizontal size={16} className="text-[#657786]" />
            </div>
          </button>
        ))}
        <button className="w-full text-left px-4 py-4 text-[15px] text-[#1DA1F2] hover:bg-[#EFF3F4] dark:hover:bg-[#38444d]/30 transition-colors cursor-pointer font-medium">
          Show more
        </button>
      </div>

      {/* Who to follow */}
      <div className="bg-[#F7F9F9] dark:bg-[#1E2732] rounded-2xl border border-transparent dark:border-[#38444d] overflow-hidden">
        <h2 className="text-xl font-extrabold text-[#14171A] dark:text-white px-4 pt-3 pb-2">
          Who to follow
        </h2>
        {SUGGESTED_USERS.map((u) => (
          <div
            key={u.id}
            className="flex items-center gap-3 px-4 py-3 hover:bg-[#EFF3F4] dark:hover:bg-[#38444d]/30 transition-colors border-t border-transparent"
          >
            <Avatar name={u.name} size="md" />
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold text-[#14171A] dark:text-white truncate hover:underline cursor-pointer">{u.name}</p>
              <p className="text-[13px] text-[#657786] truncate">@{u.handle}</p>
            </div>
            <Button
              variant={followedUsers[u.id] ? 'outline' : 'primary'}
              size="sm"
              onClick={() => toggleFollow(u.id)}
              className={cn(
                "text-[14px] !px-4 min-w-[78px]",
                followedUsers[u.id] && "hover:border-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
              )}
            >
              {followedUsers[u.id] ? 'Following' : 'Follow'}
            </Button>
          </div>
        ))}
        <button className="w-full text-left px-4 py-4 text-[15px] text-[#1DA1F2] hover:bg-[#EFF3F4] dark:hover:bg-[#38444d]/30 transition-colors cursor-pointer font-medium">
          Show more
        </button>
      </div>
    </aside>
  );
}
