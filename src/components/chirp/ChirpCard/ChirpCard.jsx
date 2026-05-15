import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Repeat2, Heart, BarChart3, Share, MoreHorizontal, Trash2 } from 'lucide-react';
import Avatar from '../../common/Avatar/Avatar';
import { useChirps } from '../../../context/UserContext';
import { useAuth } from '../../../context/AuthContext';
import { useNotifications } from '../../../context/NotificationContext';
import { formatCount } from '../../../utils/formatDate';
import { cn } from '../../../utils/helpers';

export default function ChirpCard({ chirp }) {
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { deleteChirp, toggleLike, toggleRechirp } = useChirps();
  const { addToast } = useNotifications();
  const [animatingLike, setAnimatingLike] = useState(false);

  const isOwner = currentUser?.id === chirp.user.id;

  const handleLike = (e) => {
    e.stopPropagation();
    if (!chirp.liked) {
      setAnimatingLike(true);
      setTimeout(() => setAnimatingLike(false), 450);
    }
    toggleLike(chirp.id);
  };

  const handleRechirp = (e) => {
    e.stopPropagation();
    toggleRechirp(chirp.id);
    if (!chirp.rechirped) {
      addToast('Rechirped successfully', 'success');
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this chirp?')) {
      deleteChirp(chirp.id);
      addToast('Chirp deleted', 'info');
    }
  };

  const stopProp = (e) => e.stopPropagation();

  return (
    <div
      onClick={() => navigate(`/chirp/${chirp.id}`)}
      className={cn(
        "flex gap-3 px-4 py-3 border-b border-[#E1E8ED] dark:border-[#38444d] hover:bg-[#f7f9f9] dark:hover:bg-[#1c2732] transition-colors cursor-pointer group",
        chirp.isOptimistic && "opacity-60 pointer-events-none"
      )}
    >
      <div className="flex-shrink-0">
        <Avatar name={chirp.user.name} src={chirp.user.avatar} size="md" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 min-w-0">
            <span
              onClick={(e) => {
                stopProp(e);
                navigate(`/user/${chirp.user.id}`);
              }}
              className="font-bold text-[15px] text-[#14171A] dark:text-white hover:underline truncate"
            >
              {chirp.user.name}
            </span>
            <span className="text-[#657786] text-[15px] truncate">@{chirp.user.handle}</span>
            <span className="text-[#657786] text-[15px]">·</span>
            <span className="text-[#657786] text-[15px] hover:underline">{chirp.timestamp}</span>
          </div>
          <div className="flex items-center gap-1">
            {isOwner && (
              <button
                onClick={handleDelete}
                className="p-2 rounded-full text-[#657786] hover:text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            )}
            <button
              onClick={stopProp}
              className="p-2 rounded-full text-[#657786] hover:text-[#1DA1F2] hover:bg-[#e8f5fd] transition-colors"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>

        <p className="text-[15px] text-[#14171A] dark:text-[#d9d9d9] mt-0.5 whitespace-pre-wrap leading-5">
          {chirp.content}
        </p>

        {chirp.image && (
          <div className="mt-3 rounded-2xl border border-[#E1E8ED] dark:border-[#38444d] overflow-hidden bg-[#F7F9F9] dark:bg-[#1c2732]">
            <div className="aspect-[1.8/1] flex items-center justify-center text-[#657786] text-sm">
              [Image preview]
            </div>
          </div>
        )}

        <div className="flex justify-between mt-3 max-w-[425px] -ml-2">
          {/* Comments */}
          <button
            onClick={(e) => {
              stopProp(e);
              navigate(`/chirp/${chirp.id}`);
            }}
            className="flex items-center gap-2 text-[#657786] hover:text-[#1DA1F2] transition-colors cursor-pointer group/action"
          >
            <div className="p-2 rounded-full group-hover/action:bg-[#e8f5fd]">
              <MessageCircle size={18} />
            </div>
            <span className="text-[13px]">{formatCount(chirp.comments)}</span>
          </button>

          {/* Rechirp */}
          <button
            onClick={handleRechirp}
            className={cn(
              "flex items-center gap-2 transition-colors cursor-pointer group/action",
              chirp.rechirped ? "text-green-500" : "text-[#657786] hover:text-green-500"
            )}
          >
            <div className="p-2 rounded-full group-hover/action:bg-green-50">
              <Repeat2 size={18} fill={chirp.rechirped ? "currentColor" : "none"} />
            </div>
            <span className="text-[13px]">{formatCount(chirp.rechirps)}</span>
          </button>

          {/* Like */}
          <button
            onClick={handleLike}
            className={cn(
              "flex items-center gap-2 transition-colors cursor-pointer group/action",
              chirp.liked ? "text-pink-600" : "text-[#657786] hover:text-pink-600",
              animatingLike && "animate-heart-pop"
            )}
          >
            <div className="p-2 rounded-full group-hover/action:bg-pink-50">
              <Heart size={18} fill={chirp.liked ? "currentColor" : "none"} />
            </div>
            <span className="text-[13px]">{formatCount(chirp.likes)}</span>
          </button>

          {/* Views */}
          <button
            onClick={stopProp}
            className="flex items-center gap-2 text-[#657786] hover:text-[#1DA1F2] transition-colors cursor-pointer group/action"
          >
            <div className="p-2 rounded-full group-hover/action:bg-[#e8f5fd]">
              <BarChart3 size={18} />
            </div>
            <span className="text-[13px]">{formatCount(chirp.views)}</span>
          </button>

          {/* Share */}
          <button
            onClick={stopProp}
            className="flex items-center gap-2 text-[#657786] hover:text-[#1DA1F2] transition-colors cursor-pointer group/action"
          >
            <div className="p-2 rounded-full group-hover/action:bg-[#e8f5fd]">
              <Share size={18} />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
