import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Copy, Users, Play, ArrowLeft, Crown, MessageCircle } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { PlayingCard } from '../components/PlayingCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Modal } from '../components/Modal';
import { useUser } from '../hooks/useUser';
import { useGameRoom } from '../hooks/useGameRoom';
import { makeMove, startGame, terminateRoom, changeSuit, answerQuestion } from '../utils/api';
import { Card, GameMove } from '../types';
import { CARD_SUITS } from '../utils/constants';
import toast from 'react-hot-toast';

export const GameRoomPage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const { user } = useUser();
  const { room, isLoading, error, updateGameState } = useGameRoom(roomId);

  const [selectedCards, setSelectedCards] = useState<Card[]>([]);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [showSuitSelector, setShowSuitSelector] = useState(false);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [questionAnswer, setQuestionAnswer] = useState('');

  const currentPlayer = room?.players.find(p => p.id === user?.id);
  const isMyTurn = room?.currentPlayer === user?.id;
  const isOwner = room?.owner === user?.id;
  const canStart = isOwner && room?.status === 'waiting' && room?.players.length >= 2;

  useEffect(() => {
    if (error && error.includes('not found')) {
      toast.error('Room not found');
      navigate('/play');
    }
  }, [error, navigate]);

  const copyRoomCode = () => {
    if (room?.roomCode) {
      navigator.clipboard.writeText(room.roomCode);
      toast.success('Room code copied to clipboard!');
    }
  };

  const copyRoomId = () => {
    if (room?.id) {
      navigator.clipboard.writeText(room.id);
      toast.success('Room ID copied to clipboard!');
    }
  };

  const handleStartGame = async () => {
    if (!room || !user) return;
    
    setIsActionLoading(true);
    try {
      await startGame(room.id, user.id);
      toast.success('Game started!');
      updateGameState();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to start game');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleTerminateRoom = async () => {
    if (!room || !user) return;
    
    setIsActionLoading(true);
    try {
      await terminateRoom(room.id, user.id);
      toast.success('Room terminated');
      navigate('/play');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to terminate room');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleCardClick = (card: Card) => {
    if (!isMyTurn || room?.status !== 'playing') return;

    const isSelected = selectedCards.some(c => c.id === card.id);
    
    if (isSelected) {
      setSelectedCards(selectedCards.filter(c => c.id !== card.id));
    } else {
      setSelectedCards([...selectedCards, card]);
    }
  };

  const handleDropCard = async () => {
    if (!room || !user || selectedCards.length === 0) return;
    
    // Check for special cards that need additional input
    const hasAce = selectedCards.some(card => card.value === 'A');
    const hasQuestion = selectedCards.some(card => ['8', 'Q'].includes(card.value));

    if (hasAce) {
      setShowSuitSelector(true);
      return;
    }

    if (hasQuestion) {
      setShowQuestionModal(true);
      return;
    }

    await performMove('drop');
  };

  const handlePickCard = async () => {
    if (!room || !user) return;
    await performMove('pick');
  };

  const performMove = async (action: 'drop' | 'pick', extraData?: any) => {
    if (!room || !user) return;
    
    setIsActionLoading(true);
    try {
      const move: GameMove = {
        action,
        userId: user.id,
        cards: action === 'drop' ? selectedCards : undefined
      };

      await makeMove(room.id, move);
      
      // Handle special actions after the move
      if (extraData?.suit) {
        await changeSuit(room.id, user.id, extraData.suit);
      }
      
      if (extraData?.answer) {
        await answerQuestion(room.id, user.id, extraData.answer);
      }

      setSelectedCards([]);
      setShowSuitSelector(false);
      setShowQuestionModal(false);
      setQuestionAnswer('');
      
      toast.success(`${action === 'drop' ? 'Card dropped' : 'Card picked'} successfully!`);
      updateGameState();
    } catch (error: any) {
      toast.error(error.response?.data?.message || `Failed to ${action} card`);
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleSuitSelection = async (suit: string) => {
    await performMove('drop', { suit });
  };

  const handleQuestionSubmit = async () => {
    if (!questionAnswer.trim()) {
      toast.error('Please enter an answer');
      return;
    }
    await performMove('drop', { answer: questionAnswer.trim() });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center">
        <GlassCard className="p-8 max-w-md mx-auto">
          <h2 className="text-xl font-bold text-white mb-4">Error</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <Button onClick={() => navigate('/play')}>
            <ArrowLeft className="mr-2" size={16} />
            Back to Play
          </Button>
        </GlassCard>
      </div>
    );
  }

  if (!room) return null;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Room Header */}
      <GlassCard className="p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Button variant="secondary" onClick={() => navigate('/play')}>
              <ArrowLeft size={16} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">Room {room.roomCode}</h1>
              <p className="text-gray-400">{room.players.length}/{room.numPlayers} players</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={copyRoomCode}>
              <Copy size={14} className="mr-2" />
              Code: {room.roomCode}
            </Button>
            <Button variant="secondary" size="sm" onClick={copyRoomId}>
              <Copy size={14} className="mr-2" />
              Copy ID
            </Button>
            {canStart && (
              <Button variant="success" onClick={handleStartGame} disabled={isActionLoading}>
                <Play className="mr-2" size={16} />
                Start Game
              </Button>
            )}
            {isOwner && (
              <Button variant="danger" onClick={handleTerminateRoom} disabled={isActionLoading}>
                Terminate Room
              </Button>
            )}
          </div>
        </div>
      </GlassCard>

      {room.status === 'waiting' ? (
        // Waiting Room
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <GlassCard className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Users className="text-blue-400" size={20} />
              <h2 className="text-xl font-bold text-white">Players</h2>
            </div>
            <div className="space-y-3">
              {room.players.map((player) => (
                <div
                  key={player.id}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-white/10"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {player.username.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium">{player.username}</span>
                      {room.owner === player.id && (
                        <Crown className="text-yellow-400" size={16} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {canStart && (
              <div className="mt-6 p-4 bg-green-500/20 rounded-lg border border-green-400/30">
                <p className="text-green-300 text-sm mb-2">Ready to start!</p>
                <p className="text-gray-400 text-xs">
                  You need at least 2 players to begin the game.
                </p>
              </div>
            )}
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Game Settings</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Players:</span>
                <span className="text-white">{room.numPlayers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Cards to deal:</span>
                <span className="text-white">{room.numToDeal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Room Owner:</span>
                <span className="text-white">{room.ownerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className="text-yellow-400 capitalize">{room.status}</span>
              </div>
            </div>
          </GlassCard>
        </div>
      ) : (
        // Game View
        <div className="space-y-8">
          {/* Game Status */}
          <GlassCard className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                {room.topCard && (
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-400">Top Card:</span>
                    <PlayingCard card={room.topCard} size="sm" />
                  </div>
                )}
                <div className="text-gray-400">
                  Deck: {room.deckCount} cards
                </div>
              </div>
              
              <div className="text-center">
                {isMyTurn ? (
                  <div className="text-green-400 font-bold">Your Turn!</div>
                ) : (
                  <div className="text-gray-400">
                    Waiting for {room.players.find(p => p.id === room.currentPlayer)?.username}...
                  </div>
                )}
              </div>
            </div>
          </GlassCard>

          {/* My Cards */}
          {currentPlayer && (
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Your Cards ({currentPlayer.cards.length})</h3>
                {isMyTurn && (
                  <div className="flex space-x-2">
                    <Button
                      variant="success"
                      size="sm"
                      onClick={handleDropCard}
                      disabled={selectedCards.length === 0 || isActionLoading}
                    >
                      Drop ({selectedCards.length})
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handlePickCard}
                      disabled={isActionLoading}
                    >
                      Pick Card
                    </Button>
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {currentPlayer.cards.map((card) => (
                  <PlayingCard
                    key={card.id}
                    card={card}
                    isSelected={selectedCards.some(c => c.id === card.id)}
                    onClick={() => handleCardClick(card)}
                    size="md"
                  />
                ))}
              </div>
            </GlassCard>
          )}

          {/* Other Players */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {room.players.filter(p => p.id !== user?.id).map((player) => (
              <GlassCard key={player.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                      {player.username.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-white font-medium">{player.username}</span>
                    {room.owner === player.id && (
                      <Crown className="text-yellow-400" size={14} />
                    )}
                  </div>
                  {player.isCurrentTurn && (
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  )}
                </div>
                <div className="text-gray-400 text-sm">
                  {player.cardCount} cards remaining
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Winner Display */}
          {room.status === 'finished' && room.winner && (
            <GlassCard className="p-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">🎉 Game Over! 🎉</h2>
              <p className="text-xl text-gray-300">
                {room.players.find(p => p.id === room.winner)?.username} wins!
              </p>
              <div className="mt-6">
                <Button onClick={() => navigate('/play')}>
                  <ArrowLeft className="mr-2" size={16} />
                  Back to Play
                </Button>
              </div>
            </GlassCard>
          )}
        </div>
      )}

      {/* Suit Selector Modal */}
      <Modal
        isOpen={showSuitSelector}
        onClose={() => setShowSuitSelector(false)}
        title="Choose Suit"
        size="sm"
      >
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(CARD_SUITS).map(([suit, symbol]) => (
            <Button
              key={suit}
              variant="primary"
              onClick={() => handleSuitSelection(suit)}
              className="p-4 text-2xl"
              disabled={isActionLoading}
            >
              {symbol} {suit.charAt(0).toUpperCase() + suit.slice(1)}
            </Button>
          ))}
        </div>
      </Modal>

      {/* Question Modal */}
      <Modal
        isOpen={showQuestionModal}
        onClose={() => setShowQuestionModal(false)}
        title="Answer Question"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-300">
            You played a question card! Ask other players a question or provide an answer:
          </p>
          <input
            type="text"
            value={questionAnswer}
            onChange={(e) => setQuestionAnswer(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            placeholder="Enter your question or answer..."
            maxLength={100}
          />
          <div className="flex justify-end space-x-3">
            <Button
              variant="secondary"
              onClick={() => setShowQuestionModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleQuestionSubmit}
              disabled={!questionAnswer.trim() || isActionLoading}
            >
              {isActionLoading ? <LoadingSpinner size="sm" /> : 'Submit'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};