import { useState } from 'react';
import { Rocket, Zap, Shield, Brain, Fuel, Users, Gem, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import StarField from '@/components/game/StarField';
import type { Difficulty } from '@/data/gameData';
import spaceBg from '@/assets/space-bg.jpg';

const difficulties: { value: Difficulty; label: string; description: string; icon: React.ReactNode }[] = [
  { value: 'easy', label: 'Cadet', description: 'More fuel & crew. Forgiving for new explorers.', icon: <Shield className="h-5 w-5" /> },
  { value: 'medium', label: 'Commander', description: 'Balanced resources. The intended experience.', icon: <Zap className="h-5 w-5" /> },
  { value: 'hard', label: 'Admiral', description: 'Scarce resources. Every decision matters.', icon: <Brain className="h-5 w-5" /> },
];

interface StartScreenProps {
  onStart: (difficulty: Difficulty) => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const [selected, setSelected] = useState<Difficulty>('medium');

  return (
    <div className="relative flex min-h-screen items-center justify-center" style={{ backgroundImage: `url(${spaceBg})`, backgroundSize: 'cover' }}>
      <div className="absolute inset-0 bg-background/85" />
      <StarField />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center gap-8 px-4 py-12">
        {/* Title */}
        <div className="flex flex-col items-center gap-3 text-center">
          <Rocket className="h-12 w-12 text-primary animate-float" />
          <h1 className="text-4xl font-black tracking-wider text-foreground text-glow-cyan sm:text-5xl">
            STELLAR ARCHITECT
          </h1>
          <p className="text-lg text-muted-foreground">A turn-based space exploration strategy game</p>
        </div>

        {/* How to play */}
        <Card className="w-full border-border bg-card/70 backdrop-blur-sm">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-center text-sm font-bold uppercase tracking-widest text-primary">How to Play</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { icon: <Rocket className="h-4 w-4 text-primary" />, text: 'Launch missions to planets by spending fuel.' },
                { icon: <FlaskConical className="h-4 w-4 text-secondary" />, text: 'Answer science questions to explore successfully.' },
                { icon: <Gem className="h-4 w-4 text-accent" />, text: 'Collect minerals & research to build outposts and unlock tech.' },
                { icon: <Users className="h-4 w-4 text-neon-green" />, text: 'Wrong answers cost crew — lose all crew and it\'s game over!' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 rounded-md border border-border bg-muted/40 p-3">
                  {item.icon}
                  <p className="text-xs text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="rounded-md border border-primary/30 bg-primary/5 p-3 text-center">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-primary">Goal:</span> Explore planets, build outposts, and research technologies to maximize your score in <span className="font-semibold text-accent">20 turns</span>.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Difficulty */}
        <div className="flex w-full flex-col items-center gap-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Select Difficulty</h2>
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {difficulties.map(d => (
              <button
                key={d.value}
                onClick={() => setSelected(d.value)}
                className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-center transition-all ${
                  selected === d.value
                    ? 'border-primary bg-primary/10 glow-cyan'
                    : 'border-border bg-card/50 hover:border-muted-foreground'
                }`}
              >
                <span className={selected === d.value ? 'text-primary' : 'text-muted-foreground'}>{d.icon}</span>
                <span className="text-sm font-bold text-foreground">{d.label}</span>
                <span className="text-xs text-muted-foreground">{d.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Launch */}
        <Button
          size="lg"
          className="bg-primary text-primary-foreground px-12 text-lg font-bold glow-cyan hover:bg-primary/90"
          onClick={() => onStart(selected)}
        >
          <Rocket className="mr-2 h-5 w-5" /> Launch Mission
        </Button>
      </div>
    </div>
  );
}
