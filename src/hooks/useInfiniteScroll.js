import { useEffect, useCallback } from 'react';

/**
 * useInfiniteScroll – calls a loadMore function when the user scrolls near the bottom.
 * @param {Function} loadMore Callback to load additional items.
 * @param {number} [threshold=300] Distance in pixels from the bottom before triggering.
 */
export default function useInfiniteScroll(loadMore, threshold = 300) {
  const handleScroll = useCallback(() => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    if (scrollHeight - scrollTop - clientHeight <= threshold) {
      loadMore();
    }
  }, [loadMore, threshold]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);
}
