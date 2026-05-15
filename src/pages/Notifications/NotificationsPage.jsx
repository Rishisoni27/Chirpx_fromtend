import { Settings, Maximize2, Minimize2 } from 'lucide-react';
import NotificationItem from '../../components/notification/NotificationItem/NotificationItem';
import { useNotifications } from '../../context/NotificationContext';
import { useLayout } from '../../context/LayoutContext';


export default function NotificationsPage() {
  const { notifications, markAllAsRead } = useNotifications();
  const { isExpandedLayout, toggleExpandedLayout } = useLayout();


  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#15202b]/80 backdrop-blur-md border-b border-[#E1E8ED] dark:border-[#38444d]">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-[#14171A] dark:text-white">Notifications</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleExpandedLayout}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#1c2e3f] transition-colors cursor-pointer group"
              title={isExpandedLayout ? "Collapse Layout" : "Expand Layout"}
            >
              {isExpandedLayout ? (
                <Minimize2 size={20} className="text-[#1DA1F2]" />
              ) : (
                <Maximize2 size={20} className="text-[#657786] group-hover:text-[#1DA1F2]" />
              )}
            </button>
            <button
              onClick={markAllAsRead}
              className="p-2 rounded-full hover:bg-[#e8f5fd] dark:hover:bg-[#1c2e3f] transition-colors cursor-pointer"
              title="Mark all as read"
            >
              <Settings size={20} className="text-[#14171A] dark:text-white" />
            </button>
          </div>

        </div>
      </div>

      {/* List */}
      {notifications.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-[#657786] text-lg">No notifications yet</p>
          <p className="text-[#657786] text-sm mt-1">When you get notifications, they'll show up here.</p>
        </div>
      ) : (
        notifications.map((n) => <NotificationItem key={n.id} notification={n} />)
      )}
    </div>
  );
}
