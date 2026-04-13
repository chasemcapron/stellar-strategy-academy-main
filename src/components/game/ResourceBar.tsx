import { Fuel, FlaskConical, Gem, Users, Trophy, Clock } from 'lucide-react';
import { GameState } from '@/data/gameData';

interface ResourceBarProps {
  gameState: GameState;
}

export default function ResourceBar({ gameState }: ResourceBarProps) {
  const resources = [
    { icon: Fuel, label: 'Fuel', value: gameState.fuel, colorClass: 'text-neon-cyan' },
    { icon: FlaskConical, label: 'Research', value: gameState.research, colorClass: 'text-neon-purple' },
    { icon: Gem, label: 'Minerals', value: gameState.minerals, colorClass: 'text-neon-gold' },
    { icon: Users, label: 'Crew', value: gameState.crew, colorClass: 'text-neon-green' },
    { icon: Trophy, label: 'Score', value: gameState.score, colorClass: 'text-accent' },
    { icon: Clock, label: 'Turn', value: `${gameState.turn}/20`, colorClass: 'text-muted-foreground' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card/80 px-4 py-2 backdrop-blur-sm">
      {resources.map(r => (
        <div key={r.label} className="flex items-center gap-1.5">
          <r.icon className={`h-4 w-4 ${r.colorClass}`} />
          <span className="text-xs text-muted-foreground">{r.label}</span>
          <span className={`text-sm font-bold ${r.colorClass}`}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}
