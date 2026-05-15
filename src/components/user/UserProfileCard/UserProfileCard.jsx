import { useState } from 'react';
import { MapPin, LinkIcon, Calendar } from 'lucide-react';
import Avatar from '../../common/Avatar/Avatar';
import Button from '../../common/Button/Button';

export default function UserProfileCard({ user, isOwnProfile = false }) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div>
      {/* Cover Image */}
      <div className="h-[200px] bg-gradient-to-r from-[#1DA1F2] to-[#0d8bd9] relative">
        {user.coverImage && (
          <img src={user.coverImage} alt="cover" className="w-full h-full object-cover" />
        )}
      </div>

      {/* Profile Info */}
      <div className="px-4 pb-4">
        {/* Avatar + Action Button row */}
        <div className="flex items-end justify-between -mt-[48px] mb-3 relative z-10">
          <div className="rounded-full border-4 border-white dark:border-[#15202b] bg-white dark:bg-[#15202b] overflow-hidden transition-transform hover:scale-[1.02] duration-200">
            <Avatar
              name={user.name}
              src={user.avatar}
              size="2xl"
              className="!border-0"
            />
          </div>
          <div className="mb-2">
            {isOwnProfile ? (
              <Button variant="outline" size="md" className="font-bold hover:bg-[#E1E8ED]/30">
                Edit profile
              </Button>
            ) : (
              <Button
                variant={isFollowing ? 'outline' : 'primary'}
                size="md"
                className={cn(
                  "font-bold transition-all min-w-[100px]",
                  isFollowing && "hover:border-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 group/unfollow"
                )}
                onClick={() => setIsFollowing(!isFollowing)}
              >
                <span className={cn(isFollowing && "group-hover/unfollow:hidden")}>
                  {isFollowing ? 'Following' : 'Follow'}
                </span>
                {isFollowing && (
                  <span className="hidden group-hover/unfollow:inline">Unfollow</span>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Name & Handle */}
        <h1 className="text-xl font-extrabold text-[#14171A] dark:text-white">{user.name}</h1>
        <p className="text-[15px] text-[#657786]">@{user.handle}</p>

        {/* Bio */}
        {user.bio && (
          <p className="text-[15px] text-[#14171A] dark:text-[#d9d9d9] mt-3 leading-5">{user.bio}</p>
        )}

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[15px] text-[#657786]">
          {user.location && (
            <span className="flex items-center gap-1">
              <MapPin size={16} /> {user.location}
            </span>
          )}
          {user.website && (
            <a href={`https://${user.website}`} className="flex items-center gap-1 text-[#1DA1F2] hover:underline">
              <LinkIcon size={16} /> {user.website}
            </a>
          )}
          {user.joinedDate && (
            <span className="flex items-center gap-1">
              <Calendar size={16} /> Joined {user.joinedDate}
            </span>
          )}
        </div>

        {/* Following / Followers */}
        <div className="flex items-center gap-5 mt-3">
          <span className="text-[15px]">
            <strong className="text-[#14171A] dark:text-white">{user.following}</strong>
            <span className="text-[#657786] ml-1">Following</span>
          </span>
          <span className="text-[15px]">
            <strong className="text-[#14171A] dark:text-white">{user.followers}</strong>
            <span className="text-[#657786] ml-1">Followers</span>
          </span>
        </div>
      </div>
    </div>
  );
}
