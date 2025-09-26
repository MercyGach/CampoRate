import React from 'react';
import { Card } from '../types';
import { CARD_SUITS, SUIT_COLORS } from '../utils/constants';
import { cn } from '../utils/cn';

interface PlayingCardProps {
  card: Card;
  isSelected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PlayingCard: React.FC<PlayingCardProps> = ({
  card,
  isSelected = false,
  onClick,
  size = 'md',
  className
}) => {
  const sizeClasses = {
    sm: 'w-12 h-16 text-xs',
    md: 'w-16 h-24 text-sm',
    lg: 'w-20 h-30 text-base'
  };

  const isSpecialCard = ['A', '8', 'Q'].includes(card.value);

  return (
    <div
      className={cn(
        "relative rounded-xl border-2 transition-all duration-300 cursor-pointer",
        "backdrop-blur-md shadow-lg",
        sizeClasses[size],
        isSelected 
          ? "bg-amber-200/20 border-amber-400 scale-105 shadow-amber-400/50" 
          : "bg-white/90 border-gray-300 hover:scale-105 hover:shadow-xl",
        isSpecialCard && "ring-2 ring-yellow-400/50 ring-offset-2 ring-offset-transparent",
        onClick && "hover:bg-white/95",
        className
      )}
      onClick={onClick}
    >
      {/* Card content */}
      <div className="flex flex-col h-full justify-between p-1">
        <div className="flex items-center justify-between">
          <span 
            className={cn(
              "font-bold leading-none",
              size === 'sm' ? 'text-[10px]' : size === 'md' ? 'text-xs' : 'text-sm'
            )}
            style={{ color: SUIT_COLORS[card.suit] }}
          >
            {card.value}
          </span>
          <span 
            className={cn(
              "leading-none",
              size === 'sm' ? 'text-[8px]' : size === 'md' ? 'text-xs' : 'text-sm'
            )}
            style={{ color: SUIT_COLORS[card.suit] }}
          >
            {CARD_SUITS[card.suit]}
          </span>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <span 
            className={cn(
              "font-bold",
              size === 'sm' ? 'text-lg' : size === 'md' ? 'text-2xl' : 'text-3xl'
            )}
            style={{ color: SUIT_COLORS[card.suit] }}
          >
            {CARD_SUITS[card.suit]}
          </span>
        </div>
        
        <div className="flex items-center justify-between rotate-180">
          <span 
            className={cn(
              "font-bold leading-none",
              size === 'sm' ? 'text-[10px]' : size === 'md' ? 'text-xs' : 'text-sm'
            )}
            style={{ color: SUIT_COLORS[card.suit] }}
          >
            {card.value}
          </span>
          <span 
            className={cn(
              "leading-none",
              size === 'sm' ? 'text-[8px]' : size === 'md' ? 'text-xs' : 'text-sm'
            )}
            style={{ color: SUIT_COLORS[card.suit] }}
          >
            {CARD_SUITS[card.suit]}
          </span>
        </div>
      </div>

      {/* Special card indicator */}
      {isSpecialCard && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
      )}
    </div>
  );
};