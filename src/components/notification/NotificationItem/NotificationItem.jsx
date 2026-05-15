import { Heart, UserPlus, Repeat2, MessageCircle } from 'lucide-react';
import Avatar from '../../common/Avatar/Avatar';
import { cn } from '../../../utils/helpers';

const typeConfig = {
  like: {
    icon: Heart,
    color: 'text-pink-500',
    bgColor: 'bg-pink-100',
    text: 'liked your chirp',
  },
  follow: {
    icon: UserPlus,
    color: 'text-[#1DA1F2]',
    bgColor: 'bg-blue-100',
    text: 'followed you',
  },
  comment: {
    icon: MessageCircle,
    color: 'text-[#1DA1F2]',
    bgColor: 'bg-blue-100',
    text: 'replied to your chirp',
  },
  rechirp: {
    icon: Repeat2,
    color: 'text-green-500',
    bgColor: 'bg-green-100',
    text: 'rechirped your chirp',
  },
};

export default function NotificationItem({ notification }) {
  const config = typeConfig[notification.type] || typeConfig.like;
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'flex gap-3 px-4 py-3 border-b border-[#E1E8ED] dark:border-[#38444d] hover:bg-[#f7f9f9] dark:hover:bg-[#1c2732] transition-colors cursor-pointer',
        !notification.read && 'bg-[#f0f8ff] dark:bg-[#1c2e3f]'
      )}
    >
      <div className={cn('p-2 rounded-full h-fit', config.bgColor)}>
        <Icon size={18} className={config.color} fill={notification.type === 'like' ? 'currentColor' : 'none'} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Avatar name={notification.user.name} size="sm" />
        </div>
        <p className="text-[15px] text-[#14171A] dark:text-white">
          <strong>{notification.user.name}</strong>{' '}
          <span className="text-[#657786]">{config.text}</span>
        </p>
        {notification.chirpPreview && (
          <p className="text-[15px] text-[#657786] mt-1 line-clamp-2">{notification.chirpPreview}</p>
        )}
        <span className="text-[13px] text-[#657786] mt-1 block">{notification.time}</span>
      </div>
    </div>
  );
}
