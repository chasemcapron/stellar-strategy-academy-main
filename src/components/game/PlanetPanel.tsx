import { Planet, GameState } from '@/data/gameData';
import { Button } from '@/components/ui/button';
import { Rocket, Building, MapPin } from 'lucide-react';

interface PlanetPanelProps {
  planet: Planet;
  gameState: GameState;
  onStartMission: (id: string) => void;
  onBuildOutpost: (id: string) => void;
}

export default function PlanetPanel({ planet, gameState, onStartMission, onBuildOutpost }: PlanetPanelProps) {
  const isExplored = gameState.exploredPlanets.includes(planet.id);
  const hasOutpost = gameState.outposts.includes(planet.id);
  const isEarth = planet.id === 'earth';

  return (
    <div className="rounded-lg border border-border bg-card/90 p-4 backdrop-blur-sm">
      <div className="mb-3 flex items-center gap-3">
        <div className="h-8 w-8 rounded-full" style={{ backgroundColor: planet.color, boxShadow: `0 0 12px ${planet.color}60` }} />
        <div>
          <h3 className="text-sm font-bold text-foreground">{planet.name}</h3>
          <p className="text-xs text-muted-foreground">{planet.description}</p>
        </div>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded bg-muted/50 px-2 py-1">
          <span className="text-muted-foreground">Fuel Cost: </span>
          <span className="font-bold text-neon-cyan">{planet.fuelCost}</span>
        </div>
        <div className="rounded bg-muted/50 px-2 py-1">
          <span className="text-muted-foreground">Research: </span>
          <span className="font-bold text-neon-purple">+{planet.researchReward}</span>
        </div>
        <div className="rounded bg-muted/50 px-2 py-1">
          <span className="text-muted-foreground">Minerals: </span>
          <span className="font-bold text-neon-gold">+{planet.mineralReward}</span>
        </div>
        <div className="rounded bg-muted/50 px-2 py-1">
          <span className="text-muted-foreground">Status: </span>
          <span className={`font-bold ${isExplored ? 'text-neon-green' : 'text-neon-red'}`}>
            {isExplored ? 'Explored' : 'Unknown'}
          </span>
        </div>
      </div>

      {isExplored && (
        <div className="mb-3 rounded bg-muted/30 p-2">
          <p className="text-xs italic text-muted-foreground">📡 {planet.fact}</p>
        </div>
      )}

      <div className="flex gap-2">
        {!isEarth && !isExplored && (
          <Button size="sm" className="flex-1 bg-primary text-primary-foreground glow-cyan" onClick={() => onStartMission(planet.id)}>
            <Rocket className="mr-1 h-3 w-3" /> Explore
          </Button>
        )}
        {isExplored && !hasOutpost && !isEarth && (
          <Button size="sm" variant="outline" className="flex-1 border-neon-gold text-neon-gold" onClick={() => onBuildOutpost(planet.id)}>
            <Building className="mr-1 h-3 w-3" /> Build Outpost (30 min)
          </Button>
        )}
        {hasOutpost && (
          <div className="flex items-center gap-1 text-xs text-neon-green">
            <MapPin className="h-3 w-3" /> Outpost Active
          </div>
        )}
      </div>
    </div>
  );
}
