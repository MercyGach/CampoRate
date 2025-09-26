import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Play, Users, Target, Zap } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PlayingCard } from '../components/PlayingCard';
import { Button } from '../components/Button';
import { Card } from '../types';
import { Link } from 'react-router-dom';

const sampleCards: Card[] = [
  { id: '1', suit: 'hearts', value: 'A' },
  { id: '2', suit: 'spades', value: '8' },
  { id: '3', suit: 'diamonds', value: 'Q' },
  { id: '4', suit: 'clubs', value: 'K' },
];

interface RuleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  icon?: React.ReactNode;
}

const RuleSection: React.FC<RuleSectionProps> = ({ title, children, defaultOpen = false, icon }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <GlassCard className="overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center space-x-3">
          {icon}
          <h3 className="text-xl font-bold text-white">{title}</h3>
        </div>
        {isOpen ? <ChevronDown className="text-gray-400" /> : <ChevronRight className="text-gray-400" />}
      </button>
      
      {isOpen && (
        <div className="px-6 pb-6 border-t border-white/10">
          <div className="pt-4 text-gray-300 leading-relaxed">
            {children}
          </div>
        </div>
      )}
    </GlassCard>
  );
};

export const RulesPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">How to Play NikoKadi</h1>
        <p className="text-xl text-gray-300 mb-8">
          Master the rules and become a NikoKadi champion!
        </p>
        
        <div className="flex justify-center">
          <Link to="/play">
            <Button size="lg">
              <Play className="mr-2" size={20} />
              Start Playing Now
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Overview */}
      <GlassCard className="p-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Game Overview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <Users className="mx-auto mb-3 text-blue-400" size={32} />
            <h3 className="text-lg font-semibold text-white mb-2">2-8 Players</h3>
            <p className="text-gray-400 text-sm">Play with friends or join public rooms</p>
          </div>
          
          <div className="text-center">
            <Target className="mx-auto mb-3 text-green-400" size={32} />
            <h3 className="text-lg font-semibold text-white mb-2">First to Empty</h3>
            <p className="text-gray-400 text-sm">Be the first player to play all your cards</p>
          </div>
          
          <div className="text-center">
            <Zap className="mx-auto mb-3 text-yellow-400" size={32} />
            <h3 className="text-lg font-semibold text-white mb-2">Special Cards</h3>
            <p className="text-gray-400 text-sm">Aces, 8s, and Queens have special powers</p>
          </div>
        </div>

        <p className="text-gray-300 text-center leading-relaxed">
          NikoKadi is a fast-paced card game where strategy meets luck. Players take turns playing cards 
          that match the top card's suit or value, with special cards adding exciting twists to the gameplay.
        </p>
      </GlassCard>

      {/* Game Rules Sections */}
      <div className="space-y-4">
        <RuleSection 
          title="Basic Setup" 
          defaultOpen={true}
          icon={<Users className="text-blue-400" size={20} />}
        >
          <div className="space-y-4">
            <p>
              <strong>Players:</strong> 2-8 players can join a room.
            </p>
            <p>
              <strong>Cards:</strong> Each player is dealt 5-13 cards (set by room owner).
            </p>
            <p>
              <strong>Starting:</strong> One card is placed face-up as the starting card. The remaining cards form the draw pile.
            </p>
            <p>
              <strong>Turn Order:</strong> Players take turns clockwise. The game direction can change during play.
            </p>
          </div>
        </RuleSection>

        <RuleSection 
          title="How to Play" 
          icon={<Play className="text-green-400" size={20} />}
        >
          <div className="space-y-4">
            <p>
              On your turn, you must either:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Play a card:</strong> Drop a card that matches the top card's suit OR value</li>
              <li><strong>Draw a card:</strong> If you can't play, pick a card from the deck</li>
            </ul>
            
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mt-4">
              <h4 className="font-semibold text-blue-300 mb-2">Valid Plays</h4>
              <p>If the top card is <strong>7 of Hearts</strong>, you can play:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>Any <strong>Heart</strong> (matching suit)</li>
                <li>Any <strong>7</strong> (matching value)</li>
                <li>Special cards (Ace, 8, Queen) regardless of suit</li>
              </ul>
            </div>
          </div>
        </RuleSection>

        <RuleSection 
          title="Special Cards" 
          icon={<Zap className="text-yellow-400" size={20} />}
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex justify-center">
                <PlayingCard card={sampleCards[0]} size="sm" />
              </div>
              <div className="flex justify-center">
                <PlayingCard card={sampleCards[1]} size="sm" />
              </div>
              <div className="flex justify-center">
                <PlayingCard card={sampleCards[2]} size="sm" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-red-300 mb-2">🅰️ Ace Cards</h4>
                <p>When you play an Ace, you get to choose the suit for the next player. Aces can be played on any card.</p>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-purple-300 mb-2">8️⃣ Eight Cards</h4>
                <p>Playing an 8 allows you to ask a question to all other players. They must answer before the game continues. 8s can be played on any card.</p>
              </div>

              <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-pink-300 mb-2">👸 Queen Cards</h4>
                <p>Queens are question cards that prompt interaction. When played, other players must respond to your question. Queens can be played on any card.</p>
              </div>
            </div>
          </div>
        </RuleSection>

        <RuleSection 
          title="NikoKadi Rule" 
          icon={<Target className="text-orange-400" size={20} />}
        >
          <div className="space-y-4">
            <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-orange-300 mb-2">🎯 The NikoKadi Call</h4>
              <p>
                When a player has only <strong>one card left</strong>, other players can call "NikoKadi" 
                on that player during their turn.
              </p>
            </div>

            <p><strong>How it works:</strong></p>
            <ul className="list-disc pl-6 space-y-2">
              <li>If a player plays their second-to-last card, they now have 1 card remaining</li>
              <li>Other players can now call "NikoKadi" on them</li>
              <li>If called successfully, the player with 1 card must draw 2 penalty cards</li>
              <li>Players must be quick - you can only call NikoKadi during your own turn</li>
            </ul>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mt-4">
              <p className="text-yellow-200">
                <strong>Strategy Tip:</strong> Pay attention to other players' card counts. 
                Calling NikoKadi at the right moment can prevent someone from winning!
              </p>
            </div>
          </div>
        </RuleSection>

        <RuleSection 
          title="Winning the Game" 
          icon={<Trophy className="text-gold-400" size={20} />}
        >
          <div className="space-y-4">
            <p>
              <strong>Victory Condition:</strong> The first player to play all their cards wins the game!
            </p>

            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-green-300 mb-2">🏆 How to Win</h4>
              <ul className="list-disc pl-6 space-y-2">
                <li>Play your last card when it's your turn</li>
                <li>The card must be a valid play (matching suit, value, or special card)</li>
                <li>Avoid getting caught with NikoKadi calls</li>
                <li>Use special cards strategically to control the game</li>
              </ul>
            </div>

            <p>
              Once a player wins, the game ends and all players can see the final results. 
              The winner is declared and game statistics are updated.
            </p>
          </div>
        </RuleSection>

        <RuleSection title="Strategy Tips">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-blue-300 mb-2">🧠 Basic Strategy</h4>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>Play special cards early to control the game</li>
                  <li>Keep track of played suits</li>
                  <li>Watch other players' card counts</li>
                  <li>Save powerful cards for crucial moments</li>
                </ul>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-purple-300 mb-2">⚡ Advanced Tips</h4>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>Use Aces to force difficult suits</li>
                  <li>Time your NikoKadi calls carefully</li>
                  <li>Create card combinations with questions</li>
                  <li>Bluff with your card selections</li>
                </ul>
              </div>
            </div>
          </div>
        </RuleSection>
      </div>

      {/* Call to Action */}
      <GlassCard className="p-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to Play?</h2>
        <p className="text-gray-300 mb-6">
          Now that you know the rules, jump into a game and start having fun!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/play">
            <Button size="lg">
              <Play className="mr-2" size={20} />
              Start Playing
            </Button>
          </Link>
          <Link to="/stats">
            <Button variant="secondary" size="lg">
              View Statistics
            </Button>
          </Link>
        </div>
      </GlassCard>
    </div>
  );
};

// Add Trophy import
import { Trophy } from 'lucide-react';