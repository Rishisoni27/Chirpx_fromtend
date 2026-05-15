import { createContext, useContext, useState, useCallback } from 'react';
import { MOCK_CHIRPS } from '../utils/constants';
import { generateId } from '../utils/helpers';
import { chirpService } from '../services/chirpService';

const ChirpContext = createContext(null);

export function ChirpProvider({ children }) {
  const [chirps, setChirps] = useState(MOCK_CHIRPS);

  const addChirp = useCallback(async (content, user) => {
    const tempId = generateId();
    const newChirp = {
      id: tempId,
      user,
      content,
      timestamp: 'now',
      comments: 0,
      rechirps: 0,
      likes: 0,
      views: 0,
      liked: false,
      rechirped: false,
      image: null,
      isOptimistic: true, // Flag for potential UI fading
    };
    
    // Optimistic update
    setChirps((prev) => [newChirp, ...prev]);

    try {
      // Call API
      await chirpService.createChirp(content);
      // Remove optimistic flag on success
      setChirps((prev) => prev.map(c => c.id === tempId ? { ...c, isOptimistic: false } : c));
      return { success: true };
    } catch (error) {
      // Rollback on failure
      setChirps((prev) => prev.filter((c) => c.id !== tempId));
      throw error;
    }
  }, []);

  const deleteChirp = useCallback(async (chirpId) => {
    // Optimistic update
    const previousChirps = [...chirps];
    setChirps((prev) => prev.filter((c) => c.id !== chirpId));
    
    try {
      await chirpService.deleteChirp(chirpId);
    } catch (error) {
      // Rollback
      setChirps(previousChirps);
      throw error;
    }
  }, [chirps]);

  const toggleLike = useCallback(async (chirpId) => {
    // Find current state to know which API to call
    const chirpToUpdate = chirps.find(c => c.id === chirpId);
    if (!chirpToUpdate) return;
    
    const wasLiked = chirpToUpdate.liked;

    // Optimistic update
    setChirps((prev) =>
      prev.map((c) =>
        c.id === chirpId
          ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 }
          : c
      )
    );

    try {
      if (wasLiked) {
        await chirpService.unlikeChirp(chirpId);
      } else {
        await chirpService.likeChirp(chirpId);
      }
    } catch (error) {
      // Rollback on failure
      setChirps((prev) =>
        prev.map((c) =>
          c.id === chirpId
            ? { ...c, liked: wasLiked, likes: wasLiked ? c.likes + 1 : c.likes - 1 }
            : c
        )
      );
      console.error("Failed to toggle like:", error);
    }
  }, [chirps]);

  const toggleRechirp = useCallback(async (chirpId) => {
    const chirpToUpdate = chirps.find(c => c.id === chirpId);
    if (!chirpToUpdate) return;
    
    const wasRechirped = chirpToUpdate.rechirped;

    // Optimistic update
    setChirps((prev) =>
      prev.map((c) =>
        c.id === chirpId
          ? { ...c, rechirped: !c.rechirped, rechirps: c.rechirped ? c.rechirps - 1 : c.rechirps + 1 }
          : c
      )
    );

    try {
      if (wasRechirped) {
        await chirpService.unrechirp(chirpId);
      } else {
        await chirpService.rechirp(chirpId);
      }
    } catch (error) {
      // Rollback on failure
      setChirps((prev) =>
        prev.map((c) =>
          c.id === chirpId
            ? { ...c, rechirped: wasRechirped, rechirps: wasRechirped ? c.rechirps + 1 : c.rechirps - 1 }
            : c
        )
      );
      console.error("Failed to toggle rechirp:", error);
    }
  }, [chirps]);

  return (
    <ChirpContext.Provider value={{ chirps, addChirp, deleteChirp, toggleLike, toggleRechirp }}>
      {children}
    </ChirpContext.Provider>
  );
}

export function useChirps() {
  const context = useContext(ChirpContext);
  if (!context) throw new Error('useChirps must be used within ChirpProvider');
  return context;
}

export default ChirpContext;
