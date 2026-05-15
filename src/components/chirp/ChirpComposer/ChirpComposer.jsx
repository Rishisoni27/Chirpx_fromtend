import { useState } from 'react';
import { Image, FileVideo, Smile, BarChart3, MapPin } from 'lucide-react';
import Avatar from '../../common/Avatar/Avatar';
import Button from '../../common/Button/Button';
import { useAuth } from '../../../context/AuthContext';
import { useChirps } from '../../../context/UserContext';
import { useNotifications } from '../../../context/NotificationContext';
import { CHIRP_MAX_LENGTH } from '../../../utils/constants';
import { cn } from '../../../utils/helpers';

export default function ChirpComposer({ onSuccess, placeholder = "What's happening?" }) {
  const { user } = useAuth();
  const { addChirp } = useChirps();
  const { addToast } = useNotifications();
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const charCount = text.length;
  const charRemaining = CHIRP_MAX_LENGTH - charCount;
  const isOverLimit = charRemaining < 0;
  const isNearLimit = charRemaining <= 20 && charRemaining >= 0;

  const handleSubmit = async () => {
    if (!text.trim() || isOverLimit) return;
    
    setSubmitting(true);
    try {
      await addChirp(text.trim(), user);
      setText('');
      setFocused(false);
      addToast('Your chirp was sent!', 'success');
      onSuccess?.();
    } catch (error) {
      addToast('Failed to send chirp. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const toolbarIcons = [
    { icon: Image, label: 'Media' },
    { icon: FileVideo, label: 'GIF' },
    { icon: Smile, label: 'Emoji' },
    { icon: BarChart3, label: 'Poll' },
    { icon: MapPin, label: 'Location' },
  ];

  return (
    <div className={cn(
      "flex gap-3 px-4 py-3 border-b border-[#E1E8ED] dark:border-[#38444d] transition-colors",
      focused && "bg-[#F7F9F9]/50 dark:bg-[#1c2732]/20"
    )}>
      <div className="flex-shrink-0 pt-1">
        <Avatar name={user?.name} src={user?.avatar} size="md" />
      </div>

      <div className="flex-1 min-w-0">
        <div className={cn(
          "rounded-xl transition-all duration-200",
          focused && "ring-1 ring-[#1DA1F2]/30"
        )}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder={placeholder}
            rows={focused ? 3 : 1}
            disabled={submitting}
            className="w-full resize-none border-none outline-none bg-transparent text-xl text-[#14171A] dark:text-white placeholder-[#657786] px-2 py-2 leading-6"
          />
        </div>

        {/* Divider when focused */}
        {focused && <div className="border-b border-[#E1E8ED] dark:border-[#38444d] my-3" />}

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5 -ml-2">
            {toolbarIcons.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={i}
                  title={item.label}
                  disabled={submitting}
                  className="p-2 rounded-full text-[#1DA1F2] hover:bg-[#e8f5fd] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Icon size={20} />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {/* Character counter */}
            {text.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="relative w-[30px] h-[30px]">
                  <svg viewBox="0 0 32 32" className="w-full h-full -rotate-90">
                    <circle
                      cx="16" cy="16" r="14"
                      fill="none"
                      stroke="#E1E8ED"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="16" cy="16" r="14"
                      fill="none"
                      stroke={isOverLimit ? '#F4212E' : isNearLimit ? '#FFD400' : '#1DA1F2'}
                      strokeWidth="2.5"
                      strokeDasharray={`${2 * Math.PI * 14}`}
                      strokeDashoffset={`${2 * Math.PI * 14 * (1 - Math.min(charCount / CHIRP_MAX_LENGTH, 1))}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  {isNearLimit && (
                    <span className={cn(
                      "absolute inset-0 flex items-center justify-center text-[11px] font-bold",
                      isOverLimit ? 'text-red-500' : 'text-[#657786]'
                    )}>
                      {charRemaining}
                    </span>
                  )}
                </div>
              </div>
            )}

            <Button
              onClick={handleSubmit}
              disabled={!text.trim() || isOverLimit}
              loading={submitting}
              size="md"
              className="!px-5"
            >
              Chirp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
