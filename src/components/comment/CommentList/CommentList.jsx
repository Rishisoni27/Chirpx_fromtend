import { useState } from 'react';
import { MessageCircle, Heart, Repeat2, Share, Trash2 } from 'lucide-react';
import Avatar from '../../common/Avatar/Avatar';
import { useAuth } from '../../../context/AuthContext';
import { useNotifications } from '../../../context/NotificationContext';
import { cn } from '../../../utils/helpers';
import { MOCK_COMMENTS } from '../../../utils/constants';

export default function CommentList({ chirpId }) {
  const { user } = useAuth();
  const { addToast } = useNotifications();
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (!newComment.trim() || !user) return;
    const comment = {
      id: `cm-${Date.now()}`,
      user: { 
        id: user.id, 
        name: user.name, 
        handle: user.handle, 
        avatar: user.avatar 
      },
      content: newComment.trim(),
      timestamp: 'now',
      likes: 0,
    };
    setComments((prev) => [comment, ...prev]);
    setNewComment('');
    addToast('Reply sent', 'success');
  };

  const handleDeleteComment = (commentId) => {
    setComments((prev) => prev.filter(c => c.id !== commentId));
    addToast('Comment deleted', 'info');
  };

  return (
    <div>
      {/* Comment Input */}
      <div className="flex gap-3 px-4 py-3 border-b border-[#E1E8ED] dark:border-[#38444d]">
        <Avatar name={user?.name || 'User'} src={user?.avatar} size="sm" className="mt-1" />
        <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
            placeholder="Post your reply"
            className="flex-1 bg-transparent text-[15px] text-[#14171A] dark:text-white placeholder-[#657786] outline-none py-2"
          />
          <button
            onClick={handleAddComment}
            disabled={!newComment.trim()}
            className="px-4 py-1.5 rounded-full bg-[#1DA1F2] text-white text-sm font-bold disabled:opacity-50 hover:bg-[#1a91da] transition-colors cursor-pointer"
          >
            Reply
          </button>
        </div>
      </div>

      {/* Comments */}
      {comments.map((comment) => {
        const isOwner = user?.id === comment.user.id;
        return (
          <div
            key={comment.id}
            className="flex gap-3 px-4 py-3 border-b border-[#E1E8ED] dark:border-[#38444d] hover:bg-[#f7f9f9] dark:hover:bg-[#1c2732] transition-colors group"
          >
            <Avatar name={comment.user.name} src={comment.user.avatar} size="sm" className="mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-[15px] text-[#14171A] dark:text-white">{comment.user.name}</span>
                  <span className="text-[#657786] text-[15px]">@{comment.user.handle}</span>
                  <span className="text-[#657786] text-[15px]">·</span>
                  <span className="text-[#657786] text-[15px]">{comment.timestamp}</span>
                </div>
                {isOwner && (
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    className="p-1.5 rounded-full text-[#657786] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            <p className="text-[15px] text-[#14171A] dark:text-[#d9d9d9] mt-0.5 whitespace-pre-wrap">{comment.content}</p>
            <div className="flex items-center gap-6 mt-2 -ml-2">
              <button className="flex items-center gap-1 text-[#657786] hover:text-[#1DA1F2] transition-colors cursor-pointer">
                <span className="p-1.5 rounded-full hover:bg-[#e8f5fd]"><MessageCircle size={15} /></span>
              </button>
              <button className="flex items-center gap-1 text-[#657786] hover:text-green-500 transition-colors cursor-pointer">
                <span className="p-1.5 rounded-full hover:bg-green-50"><Repeat2 size={15} /></span>
              </button>
              <button className="flex items-center gap-1 text-[#657786] hover:text-pink-500 transition-colors cursor-pointer">
                <span className="p-1.5 rounded-full hover:bg-pink-50"><Heart size={15} /></span>
                {comment.likes > 0 && <span className="text-[13px]">{comment.likes}</span>}
              </button>
              <button className="flex items-center gap-1 text-[#657786] hover:text-[#1DA1F2] transition-colors cursor-pointer">
                <span className="p-1.5 rounded-full hover:bg-[#e8f5fd]"><Share size={15} /></span>
              </button>
            </div>
          </div>
        </div>
      );
    })}
    </div>
  );
}
