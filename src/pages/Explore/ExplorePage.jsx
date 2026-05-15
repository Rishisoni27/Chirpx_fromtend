import { useState } from 'react';
import { Search } from 'lucide-react';
import { TRENDS, MOCK_USERS } from '../../utils/constants';
import Avatar from '../../components/common/Avatar/Avatar';
import Button from '../../components/common/Button/Button';
import { cn } from '../../utils/helpers';

const tabs = ['For you', 'Trending', 'News', 'Sports', 'Entertainment'];

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('For you');
  const [followedUsers, setFollowedUsers] = useState({});

  const filteredUsers = searchQuery
    ? MOCK_USERS.filter(
        (u) =>
          u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          u.handle.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const toggleFollow = (userId) => {
    setFollowedUsers((prev) => ({ ...prev, [userId]: !prev[userId] }));
  };

  return (
    <div>
      {/* Search Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#15202b]/80 backdrop-blur-md">
        <div className="px-4 py-2">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#657786]" />
            <input
              type="text"
              placeholder="Search ChirpX"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 rounded-full bg-[#EFF3F4] dark:bg-[#202327] text-[#14171A] dark:text-white text-sm placeholder-[#657786] focus:outline-none focus:ring-2 focus:ring-[#1DA1F2] focus:bg-white dark:focus:bg-[#15202b] transition-all border border-transparent focus:border-[#1DA1F2]"
            />
          </div>
        </div>

        {/* Tabs */}
        {!searchQuery && (
          <div className="flex border-b border-[#E1E8ED] dark:border-[#38444d]">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'flex-1 py-3.5 text-[15px] font-medium text-center transition-colors relative hover:bg-[#e8f5fd]/50 dark:hover:bg-[#1c2e3f] cursor-pointer',
                  activeTab === tab
                    ? 'font-bold text-[#14171A] dark:text-white'
                    : 'text-[#657786]'
                )}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-[#1DA1F2] rounded-full" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      {searchQuery ? (
        <div>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((u) => (
              <div key={u.id} className="flex items-center gap-3 px-4 py-3 hover:bg-[#f7f9f9] dark:hover:bg-[#1c2732] transition-colors cursor-pointer">
                <Avatar name={u.name} src={u.avatar} size="md" />
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-[#14171A] dark:text-white truncate">{u.name}</p>
                  <p className="text-[13px] text-[#657786] truncate">@{u.handle}</p>
                  <p className="text-[13px] text-[#657786] truncate">{u.bio}</p>
                </div>
                <Button
                  variant={followedUsers[u.id] ? 'outline' : 'secondary'}
                  size="sm"
                  onClick={() => toggleFollow(u.id)}
                >
                  {followedUsers[u.id] ? 'Following' : 'Follow'}
                </Button>
              </div>
            ))
          ) : (
            <div className="py-16 text-center">
              <p className="text-[#657786] text-lg">No results for "{searchQuery}"</p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-extrabold text-[#14171A] dark:text-white px-4 pt-4 pb-2">Trends for you</h2>
          {TRENDS.map((trend, i) => (
            <button
              key={i}
              className="w-full text-left px-4 py-3 hover:bg-[#f7f9f9] dark:hover:bg-[#1c2732] transition-colors cursor-pointer"
            >
              <p className="text-[13px] text-[#657786]">{i + 1} · Trending</p>
              <p className="text-[15px] font-bold text-[#14171A] dark:text-white mt-0.5">{trend.tag}</p>
              <p className="text-[13px] text-[#657786] mt-0.5">{trend.chirps} Chirps</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
