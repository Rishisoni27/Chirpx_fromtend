import { Routes, Route, Navigate } from 'react-router-dom';
import LayoutWrapper from '../components/layout/LayoutWrapper/LayoutWrapper';
import HomePage from '../pages/Home/HomePage';
import ProfilePage from '../pages/Profile/ProfilePage';
import ChirpDetailPage from '../pages/ChirpDetail/ChirpDetailPage';
import NotificationsPage from '../pages/Notifications/NotificationsPage';
import ExplorePage from '../pages/Explore/ExplorePage';
import LoginPage from '../pages/Auth/LoginPage';
import RegisterPage from '../pages/Auth/RegisterPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth routes - no layout */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* App routes - with layout */}
      <Route element={<LayoutWrapper />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/user/:id" element={<ProfilePage />} />
        <Route path="/chirp/:id" element={<ChirpDetailPage />} />
        <Route path="/messages" element={<PlaceholderPage title="Messages" />} />
        <Route path="/bookmarks" element={<PlaceholderPage title="Bookmarks" />} />
        <Route path="/lists" element={<PlaceholderPage title="Lists" />} />
      </Route>

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div>
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#15202b]/80 backdrop-blur-md border-b border-[#E1E8ED] dark:border-[#38444d]">
        <h1 className="text-xl font-bold text-[#14171A] dark:text-white px-4 py-3">{title}</h1>
      </div>
      <div className="py-16 text-center">
        <p className="text-[#657786] text-lg">{title} coming soon</p>
        <p className="text-[#657786] text-sm mt-1">This feature is under development.</p>
      </div>
    </div>
  );
}
