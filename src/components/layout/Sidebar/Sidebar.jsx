import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, Bell, Mail, Bookmark, List, User, MoreHorizontal, Feather, LogOut } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useNotifications } from '../../../context/NotificationContext';
import Avatar from '../../common/Avatar/Avatar';
import Button from '../../common/Button/Button';
import LogoutModal from '../../common/LogoutModal/LogoutModal';
import { useLayout } from '../../../context/LayoutContext';
import { cn } from '../../../utils/helpers';


const iconMap = {
  Home, Search, Bell, Mail, Bookmark, List, User,
};

const navItems = [
  { label: 'Home', path: '/home', icon: 'Home' },
  { label: 'Explore', path: '/explore', icon: 'Search' },
  { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  { label: 'Messages', path: '/messages', icon: 'Mail' },
  { label: 'Bookmarks', path: '/bookmarks', icon: 'Bookmark' },
  { label: 'Lists', path: '/lists', icon: 'List' },
  { label: 'Profile', path: '/profile', icon: 'User' },
];

export default function Sidebar({ onCompose }) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const { isExpandedLayout } = useLayout();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);


  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      <aside className="sticky top-0 h-screen flex flex-col justify-between py-3 px-2 xl:px-4 w-[72px] xl:w-[275px]">
      {/* Logo */}
      <div>
        <NavLink to="/home" className="inline-flex items-center gap-2 px-3 py-3 rounded-full hover:bg-[#e8f5fd] transition-colors">
          <Feather size={28} className="text-[#1DA1F2] shrink-0" />
          <span className={cn(
            "text-xl font-bold text-[#1DA1F2] transition-all duration-300 overflow-hidden whitespace-nowrap",
            isExpandedLayout ? "xl:w-32 xl:opacity-100 xl:ml-2" : "w-0 opacity-0 ml-0"
          )}>
            ChirpX
          </span>
        </NavLink>

        {/* Nav Items */}
        <nav className="mt-1 flex flex-col gap-0.5">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-3 py-3 rounded-full transition-colors text-xl group ${
                    isActive
                      ? 'font-bold text-[#14171A] dark:text-white'
                      : 'text-[#14171A] dark:text-[#d9d9d9] hover:bg-[#e8f5fd] dark:hover:bg-[#1c2e3f]'
                  }`
                }
              >
                <div className="relative shrink-0">
                  <Icon size={26} strokeWidth={1.75} />
                  {item.label === 'Notifications' && unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-[#1DA1F2] text-white text-[11px] font-bold rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <span className={cn(
                  "text-[17px] transition-all duration-300 overflow-hidden whitespace-nowrap",
                  isExpandedLayout ? "xl:w-32 xl:opacity-100 xl:ml-4" : "w-0 opacity-0 ml-0"
                )}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}

          {/* More */}
          <button className="flex items-center px-3 py-3 rounded-full transition-colors text-[#14171A] dark:text-[#d9d9d9] hover:bg-[#e8f5fd] dark:hover:bg-[#1c2e3f] cursor-pointer w-full group">
            <MoreHorizontal size={26} strokeWidth={1.75} className="shrink-0" />
            <span className={cn(
              "text-[17px] transition-all duration-300 overflow-hidden whitespace-nowrap",
              isExpandedLayout ? "xl:w-32 xl:opacity-100 xl:ml-4" : "w-0 opacity-0 ml-0"
            )}>
              More
            </span>
          </button>
        </nav>

        {/* Chirp Button */}
        <div className="mt-4">
          {isExpandedLayout ? (
            <>
              <Button
                onClick={onCompose}
                size="lg"
                fullWidth
                className="hidden xl:flex !py-3.5 text-[17px]"
              >
                Chirp
              </Button>
              <Button
                onClick={onCompose}
                size="icon"
                className="xl:hidden !p-3 mx-auto"
              >
                <Feather size={22} />
              </Button>
            </>
          ) : (
            <Button
              onClick={onCompose}
              size="icon"
              className="!p-3 mx-auto flex"
            >
              <Feather size={22} />
            </Button>
          )}
        </div>
      </div>

      {/* User Profile at bottom */}
      {user && (
        <div className="relative">
          <button
            onClick={() => setLogoutModalOpen(true)}
            className="flex items-center gap-3 p-3 rounded-full hover:bg-[#e8f5fd] dark:hover:bg-[#1c2e3f] transition-colors cursor-pointer w-full group"
          >
            <Avatar name={user.name} size="md" className="shrink-0" />
            <div className={cn(
              "text-left flex-1 min-w-0 transition-all duration-300 overflow-hidden whitespace-nowrap",
              isExpandedLayout ? "xl:w-40 xl:opacity-100 xl:ml-3" : "w-0 opacity-0 ml-0"
            )}>
              <p className="text-sm font-bold text-[#14171A] dark:text-white truncate">{user.name}</p>
              <p className="text-sm text-[#657786] truncate">@{user.handle}</p>
            </div>
            <LogOut size={18} className={cn(
              "text-[#657786] group-hover:text-red-500 transition-all duration-300 shrink-0",
              isExpandedLayout ? "xl:opacity-100 xl:w-5" : "w-0 opacity-0"
            )} />
          </button>
        </div>
      )}
    </aside>

    <LogoutModal 
      isOpen={logoutModalOpen} 
      onClose={() => setLogoutModalOpen(false)}
      onConfirm={handleLogout}
      user={user}
    />
  </>
  );
}
