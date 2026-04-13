import { useState } from 'react';
import { Question } from '@/data/gameData';
import { Button } from '@/components/ui/button';
import { Brain, CheckCircle2, XCircle } from 'lucide-react';
import { sfxClick, sfxCorrect, sfxWrong } from '@/hooks/useAudio';

interface QuizPanelProps {
  question: Question;
  onAnswer: (index: number) => void;
  planetName: string;
}

export default function QuizPanel({ question, onAnswer, planetName }: QuizPanelProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (index: number) => {
    if (revealed) return;
    sfxClick();
    setSelected(index);
    setRevealed(true);
    const correct = index === question.correctIndex;
    setTimeout(() => { correct ? sfxCorrect() : sfxWrong(); }, 300);
    setTimeout(() => onAnswer(index), 2000);
  };

  const isCorrect = selected === question.correctIndex;

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-xl border border-border bg-card/95 p-6 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Brain className="h-5 w-5 text-neon-purple" />
        <span className="text-xs text-muted-foreground">Mission to {planetName} — Science Challenge</span>
      </div>

      <div className="flex items-center gap-2">
        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${
          question.difficulty === 'easy' ? 'bg-neon-green/20 text-neon-green' :
          question.difficulty === 'medium' ? 'bg-neon-gold/20 text-neon-gold' :
          'bg-neon-red/20 text-neon-red'
        }`}>
          {question.difficulty.toUpperCase()}
        </span>
        <span className="text-xs text-muted-foreground">{question.category}</span>
        <span className="text-xs text-neon-purple">×{question.rewardMultiplier} reward</span>
      </div>

      <h2 className="text-center text-lg font-bold text-foreground">{question.question}</h2>

      <div className="grid w-full gap-3">
        {question.options.map((option, i) => {
          let variant: 'outline' | 'default' | 'destructive' = 'outline';
          let extraClass = 'border-border text-foreground hover:border-primary hover:bg-primary/10';
          
          if (revealed) {
            if (i === question.correctIndex) {
              extraClass = 'border-neon-green bg-neon-green/10 text-neon-green';
            } else if (i === selected) {
              extraClass = 'border-neon-red bg-neon-red/10 text-neon-red';
            } else {
              extraClass = 'opacity-40 border-border text-muted-foreground';
            }
          }

          return (
            <Button
              key={i}
              variant="outline"
              className={`h-auto justify-start py-3 text-left text-sm ${extraClass}`}
              onClick={() => handleSelect(i)}
              disabled={revealed}
            >
              <span className="mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              {option}
              {revealed && i === question.correctIndex && <CheckCircle2 className="ml-auto h-4 w-4" />}
              {revealed && i === selected && i !== question.correctIndex && <XCircle className="ml-auto h-4 w-4" />}
            </Button>
          );
        })}
      </div>

      {revealed && (
        <div className={`w-full rounded-lg p-3 text-sm ${isCorrect ? 'bg-neon-green/10 text-neon-green' : 'bg-neon-red/10 text-neon-red'}`}>
          <p className="mb-1 font-bold">{isCorrect ? '✅ Correct!' : '❌ Incorrect!'}</p>
          <p className="text-foreground/80">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
