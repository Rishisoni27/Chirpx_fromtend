import { NavLink } from 'react-router-dom';
import { Home, Search, Bell, Mail, Feather } from 'lucide-react';
import { useNotifications } from '../../../context/NotificationContext';

export default function MobileNav({ onCompose }) {
  const { unreadCount } = useNotifications();

  const items = [
    { icon: Home, path: '/home' },
    { icon: Search, path: '/explore' },
    { icon: Bell, path: '/notifications', badge: unreadCount },
    { icon: Mail, path: '/messages' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-[#15202b]/90 backdrop-blur-md border-t border-[#E1E8ED] dark:border-[#38444d] z-50">
      <div className="flex items-center justify-around py-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative p-3 rounded-full transition-colors ${
                  isActive ? 'text-[#1DA1F2]' : 'text-[#657786] hover:text-[#1DA1F2]'
                }`
              }
            >
              <Icon size={24} />
              {item.badge > 0 && (
                <span className="absolute top-1.5 right-1.5 w-[16px] h-[16px] bg-[#1DA1F2] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Floating Compose Button */}
      <button
        onClick={onCompose}
        className="absolute -top-16 right-4 w-14 h-14 bg-[#1DA1F2] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#1a91da] transition-colors cursor-pointer"
      >
        <Feather size={24} />
      </button>
    </nav>
  );
}
