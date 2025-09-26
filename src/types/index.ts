export interface User {
  id: string;
  username: string;
  avatar?: string;
}

export interface Card {
  suit: 'hearts' | 'diamonds' | 'clubs' | 'spades';
  value: string;
  id: string;
}

export interface Player {
  id: string;
  username: string;
  cards: Card[];
  cardCount: number;
  isCurrentTurn: boolean;
  position: number;
}

export interface Room {
  id: string;
  roomCode: string;
  owner: string;
  ownerName: string;
  numPlayers: number;
  numToDeal: number;
  players: Player[];
  status: 'waiting' | 'playing' | 'finished';
  currentPlayer?: string;
  gameDirection: 'forward' | 'backward';
  topCard?: Card;
  deckCount: number;
  winner?: string;
  createdAt: string;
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