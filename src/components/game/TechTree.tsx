import { Technology } from '@/data/gameData';
import { Button } from '@/components/ui/button';
import { Zap, Lock, Check } from 'lucide-react';

interface TechTreeProps {
  techs: Technology[];
  research: number;
  minerals: number;
  onResearch: (id: string) => void;
}

export default function TechTree({ techs, research, minerals, onResearch }: TechTreeProps) {
  return (
    <div className="rounded-lg border border-border bg-card/90 p-4 backdrop-blur-sm">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
        <Zap className="h-4 w-4 text-neon-purple" /> Technology Lab
      </h3>
      <div className="space-y-2">
        {techs.map(tech => {
          const canAfford = research >= tech.cost.research && minerals >= tech.cost.minerals;
          return (
            <div key={tech.id} className={`rounded border p-2 ${tech.unlocked ? 'border-neon-green/30 bg-neon-green/5' : 'border-border'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-foreground">{tech.name}</span>
                  <p className="text-xs text-muted-foreground">{tech.description}</p>
                </div>
                {tech.unlocked ? (
                  <Check className="h-4 w-4 text-neon-green" />
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    className={`h-7 text-xs ${canAfford ? 'border-neon-purple text-neon-purple' : 'opacity-50'}`}
                    disabled={!canAfford}
                    onClick={() => onResearch(tech.id)}
                  >
                    <Lock className="mr-1 h-3 w-3" />
                    {tech.cost.research}R / {tech.cost.minerals}M
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
