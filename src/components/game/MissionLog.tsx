import { ScrollArea } from '@/components/ui/scroll-area';
import { Terminal } from 'lucide-react';

interface MissionLogProps {
  log: string[];
}

export default function MissionLog({ log }: MissionLogProps) {
  return (
    <div className="rounded-lg border border-border bg-card/90 backdrop-blur-sm">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <Terminal className="h-3 w-3 text-neon-cyan" />
        <span className="text-xs font-bold text-muted-foreground">Mission Log</span>
      </div>
      <ScrollArea className="h-32 px-3 py-2">
        <div className="space-y-1">
          {log.map((entry, i) => (
            <p key={i} className="font-mono text-xs text-muted-foreground">
              <span className="text-neon-cyan/50">{'>'}</span> {entry}
            </p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
