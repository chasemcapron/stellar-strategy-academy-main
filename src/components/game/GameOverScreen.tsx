import { Button } from '@/components/ui/button';
import { Trophy, RotateCcw, Star } from 'lucide-react';
import { GameState, Planet } from '@/data/gameData';

interface GameOverScreenProps {
  gameState: GameState;
  planets: Planet[];
  onReset: () => void;
}

export default function GameOverScreen({ gameState, planets, onReset }: GameOverScreenProps) {
  const explored = gameState.exploredPlanets.length - 1; // minus Earth
  const outposts = gameState.outposts.length - 1;
  const techCount = gameState.technologies.length;
  
  const rating = gameState.score >= 500 ? 'S' : gameState.score >= 350 ? 'A' : gameState.score >= 200 ? 'B' : gameState.score >= 100 ? 'C' : 'D';
  const ratingColors: Record<string, string> = { S: 'text-neon-gold', A: 'text-neon-green', B: 'text-neon-cyan', C: 'text-neon-purple', D: 'text-neon-red' };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <Trophy className="h-16 w-16 text-neon-gold animate-float" />
      <h1 className="text-3xl font-bold text-foreground text-glow-cyan">Mission Complete</h1>
      
      <div className={`text-6xl font-black ${ratingColors[rating]}`}>
        {rating}
      </div>
      
      <div className="grid grid-cols-2 gap-4 rounded-lg border border-border bg-card/90 p-6 backdrop-blur-sm">
        <div className="text-center">
          <p className="text-2xl font-bold text-neon-gold">{gameState.score}</p>
          <p className="text-xs text-muted-foreground">Total Score</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-neon-cyan">{explored}/7</p>
          <p className="text-xs text-muted-foreground">Planets Explored</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-neon-green">{outposts}</p>
          <p className="text-xs text-muted-foreground">Outposts Built</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-neon-purple">{techCount}</p>
          <p className="text-xs text-muted-foreground">Tech Researched</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        {planets.filter(p => p.explored && p.id !== 'earth').map(p => (
          <div key={p.id} className="flex items-center gap-2 text-xs text-muted-foreground">
            <Star className="h-3 w-3 text-neon-gold" />
            <span>{p.name}: {p.fact}</span>
          </div>
        ))}
      </div>

      <Button onClick={onReset} className="bg-primary text-primary-foreground glow-cyan">
        <RotateCcw className="mr-2 h-4 w-4" /> Play Again
      </Button>
    </div>
  );
}
