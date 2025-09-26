import { useState, useEffect, useCallback } from 'react';
import { Room } from '../types';
import { getRoomDetails, getGameData } from '../utils/api';
import toast from 'react-hot-toast';

export const useGameRoom = (roomId: string | undefined) => {
  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRoomData = useCallback(async () => {
    if (!roomId) return;

    try {
      setError(null);
      const roomData = await getRoomDetails(roomId);
      setRoom(roomData);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch room data';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [roomId]);

  const fetchGameData = useCallback(async () => {
    if (!roomId) return;

    try {
      const gameData = await getGameData(roomId);
      setRoom(gameData);
    } catch (err: any) {
      console.error('Failed to fetch game data:', err);
    }
  }, [roomId]);

  useEffect(() => {
    fetchRoomData();
  }, [fetchRoomData]);

  // Real-time updates every 5 seconds
  useEffect(() => {
    if (!roomId || room?.status !== 'playing') return;

    const interval = setInterval(() => {
      fetchGameData();
    }, 5000);

    return () => clearInterval(interval);
  }, [roomId, room?.status, fetchGameData]);

  return {
    room,
    isLoading,
    error,
    refetch: fetchRoomData,
    updateGameState: fetchGameData
  };
};