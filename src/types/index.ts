export interface User {
  id: string;
  username: string;
  avatar?: string;
}


// Card as string (e.g. '6♠') for backend, but keep Card type for UI
export type Card = string;

// Player as per backend
export interface Player {
  userId: string;
  username: string;
  hand: Card[];
}

export interface Room {
  roomId: string;
  roomCode: string;
  owner: string;
  ownerName: string;
  numPlayers: number;
  numToDeal: number;
  playerList: Player[];
  currentPlayer: number; // index in playerList
  gameDirection: 'forward' | 'backward';
  topCard: Card;
  stack: Card[];
  deckCount?: number; // can be derived from stack/players
  winner?: string | null;
  createdAt: string;
  lastActiveAt: string;
  isCard: string[];
  isTerminated: boolean;
  terminatedAt: string | null;
  awaitingSpecialAction: null | string;
  currentSuit: string | null;
  feedingCount: number;
  playerCardsDropped: Record<string, Card[]>;
  playerTotalCardsDropped: Record<string, number>;
  skipCount: number;
  specialCard: string | null;
  status?: 'waiting' | 'playing' | 'finished'; // for UI
}

export interface GameStats {
  totalGames: number;
  activeGames: number;
  playersOnline: number;
  gamesPlayed: number;
  gamesWon: number;
}

export interface GameMove {
  action: 'drop' | 'pick';
  cards?: Card[];
  userId: string;
}

export interface SpecialAction {
  type: 'suit_change' | 'question_card' | 'ace_drop';
  data: any;
}