import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Repeat2, Heart, Share, BarChart3, Trash2 } from 'lucide-react';
import Avatar from '../../components/common/Avatar/Avatar';
import CommentList from '../../components/comment/CommentList/CommentList';
import { useChirps } from '../../context/UserContext';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { formatCount } from '../../utils/formatDate';
import { cn } from '../../utils/helpers';

export default function ChirpDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { chirps, toggleLike, toggleRechirp, deleteChirp } = useChirps();
  const { addToast } = useNotifications();

  const chirp = chirps.find((c) => c.id === id);
  const isOwner = currentUser?.id === chirp?.user.id;

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this chirp?')) {
      deleteChirp(chirp.id);
      addToast('Chirp deleted', 'info');
      navigate('/home');
    }
  };

  if (!chirp) {
    return (
      <div className="py-16 text-center">
        <p className="text-[#657786] text-lg">Chirp not found</p>
      </div>
    );
  }

  const actions = [
    { icon: MessageCircle, count: chirp.comments, active: false, color: 'hover:text-[#1DA1F2]', activeColor: 'text-[#1DA1F2]', onClick: () => {} },
    { icon: Repeat2, count: chirp.rechirps, active: chirp.rechirped, color: 'hover:text-green-500', activeColor: 'text-green-500', onClick: () => toggleRechirp(chirp.id) },
    { icon: Heart, count: chirp.likes, active: chirp.liked, color: 'hover:text-pink-500', activeColor: 'text-pink-500', onClick: () => toggleLike(chirp.id), fill: chirp.liked },
    { icon: Share, count: null, active: false, color: 'hover:text-[#1DA1F2]', activeColor: '', onClick: () => {} },
  ];

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#15202b]/80 backdrop-blur-md border-b border-[#E1E8ED] dark:border-[#38444d]">
        <div className="flex items-center gap-6 px-4 py-2.5">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-[#E1E8ED] dark:hover:bg-[#38444d] transition-colors cursor-pointer"
          >
            <ArrowLeft size={20} className="text-[#14171A] dark:text-white" />
          </button>
          <h1 className="text-xl font-bold text-[#14171A] dark:text-white flex-1">Chirp</h1>
          {isOwner && (
            <button
              onClick={handleDelete}
              className="p-2 rounded-full text-[#657786] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
              title="Delete Chirp"
            >
              <Trash2 size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Chirp Detail */}
      <div className="px-4 py-3 border-b border-[#E1E8ED] dark:border-[#38444d]">
        {/* User Row */}
        <div className="flex items-center gap-3 mb-3">
          <Avatar name={chirp.user.name} src={chirp.user.avatar} size="md" />
          <div>
            <p className="font-bold text-[15px] text-[#14171A] dark:text-white">{chirp.user.name}</p>
            <p className="text-[15px] text-[#657786]">@{chirp.user.handle}</p>
          </div>
        </div>

        {/* Content */}
        <p className="text-[17px] text-[#14171A] dark:text-[#d9d9d9] leading-6 whitespace-pre-wrap">{chirp.content}</p>

        {/* Timestamp */}
        <p className="text-[15px] text-[#657786] mt-3 py-3 border-b border-[#E1E8ED] dark:border-[#38444d]">
          10:30 AM · May 20, 2024
        </p>

        {/* Stats */}
        <div className="flex items-center gap-5 py-3 border-b border-[#E1E8ED] dark:border-[#38444d] text-[15px]">
          <span>
            <strong className="text-[#14171A] dark:text-white">{chirp.rechirps}</strong>
            <span className="text-[#657786] ml-1">Rechirps</span>
          </span>
          <span>
            <strong className="text-[#14171A] dark:text-white">{chirp.likes}</strong>
            <span className="text-[#657786] ml-1">Likes</span>
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-around py-2 border-b border-[#E1E8ED] dark:border-[#38444d]">
          {actions.map((action, i) => {
            const Icon = action.icon;
            return (
              <button
                key={i}
                onClick={action.onClick}
                className={cn(
                  'p-2 rounded-full transition-colors cursor-pointer',
                  action.active ? action.activeColor : 'text-[#657786]',
                  action.color,
                  'hover:bg-[#e8f5fd] dark:hover:bg-[#1c2e3f]'
                )}
              >
                <Icon size={22} fill={action.fill ? 'currentColor' : 'none'} strokeWidth={1.75} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Comments */}
      <CommentList chirpId={id} />
    </div>
  );
}
