import { useGameState } from '@/hooks/useGameState';
import ResourceBar from '@/components/game/ResourceBar';
import SolarSystemMap from '@/components/game/SolarSystemMap';
import PlanetPanel from '@/components/game/PlanetPanel';
import QuizPanel from '@/components/game/QuizPanel';
import TechTree from '@/components/game/TechTree';
import MissionLog from '@/components/game/MissionLog';
import GameOverScreen from '@/components/game/GameOverScreen';
import StartScreen from '@/components/game/StartScreen';
import { Button } from '@/components/ui/button';
import { SkipForward, Rocket, Volume2, VolumeX } from 'lucide-react';
import spaceBg from '@/assets/space-bg.jpg';
import { useAmbientMusic, sfxLaunch, sfxBuild, sfxResearch, sfxEndTurn, sfxSelectPlanet, sfxGameOver, sfxStart } from '@/hooks/useAudio';
import { useEffect, useRef, useCallback } from 'react';

export default function StellarArchitect() {
  const {
    started, gameState, planets, techs,
    selectPlanet, startMission, answerQuestion, buildOutpost,
    researchTech, endTurn, returnToMap, resetGame, startGame,
  } = useGameState();

  const ambient = useAmbientMusic();
  const prevPhaseRef = useRef(gameState.currentPhase);
  const prevGameOverRef = useRef(gameState.gameOver);

  // Wrap actions with sound effects
  const handleSelectPlanet = useCallback((id: string) => { sfxSelectPlanet(); selectPlanet(id); }, [selectPlanet]);
  const handleStartMission = useCallback((id: string) => { sfxLaunch(); startMission(id); }, [startMission]);
  const handleBuildOutpost = useCallback((id: string) => { sfxBuild(); buildOutpost(id); }, [buildOutpost]);
  const handleResearchTech = useCallback((id: string) => { sfxResearch(); researchTech(id); }, [researchTech]);
  const handleEndTurn = useCallback(() => { sfxEndTurn(); endTurn(); }, [endTurn]);
  const handleStartGame = useCallback((d: any) => { sfxStart(); ambient.start(); startGame(d); }, [startGame, ambient]);

  // Detect game over
  useEffect(() => {
    if (gameState.gameOver && !prevGameOverRef.current) {
      sfxGameOver();
      ambient.stop();
    }
    prevGameOverRef.current = gameState.gameOver;
  }, [gameState.gameOver, ambient]);

  if (!started) {
    return <StartScreen onStart={handleStartGame} />;
  }

  if (gameState.gameOver) {
    return (
      <div className="relative min-h-screen" style={{ backgroundImage: `url(${spaceBg})`, backgroundSize: 'cover' }}>
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10">
          <GameOverScreen gameState={gameState} planets={planets} onReset={resetGame} />
        </div>
      </div>
    );
  }

  const selectedPlanetData = planets.find(p => p.id === gameState.selectedPlanet);

  return (
    <div className="relative flex min-h-screen flex-col" style={{ backgroundImage: `url(${spaceBg})`, backgroundSize: 'cover' }}>
      <div className="absolute inset-0 bg-background/70" />
      
      <div className="relative z-10 flex flex-col gap-3 p-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-lg font-black text-foreground">
            <Rocket className="h-5 w-5 text-primary" />
            <span className="text-glow-cyan">STELLAR ARCHITECT</span>
          </h1>
          <div className="flex items-center gap-2">
            <ResourceBar gameState={gameState} />
            <Button size="sm" variant="outline" className="border-primary text-primary" onClick={handleEndTurn}>
              <SkipForward className="mr-1 h-3 w-3" /> End Turn
            </Button>
            {ambient.playing && (
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-muted-foreground" onClick={ambient.toggleMute} title={ambient.muted ? 'Unmute' : 'Mute'}>
                {ambient.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </div>

        {/* Main content */}
        {gameState.currentPhase === 'quiz' && gameState.currentQuestion && gameState.missionTarget ? (
          <div className="flex flex-1 items-center justify-center py-12">
            <QuizPanel
              question={gameState.currentQuestion}
              onAnswer={answerQuestion}
              planetName={planets.find(p => p.id === gameState.missionTarget)?.name || ''}
            />
          </div>
        ) : gameState.currentPhase === 'mission-result' ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-12">
            <p className="text-lg font-bold text-foreground">
              {gameState.log[gameState.log.length - 1]}
            </p>
            <Button onClick={returnToMap} className="bg-primary text-primary-foreground">
              Return to Map
            </Button>
          </div>
        ) : (
          <div className="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-4">
            {/* Solar System Map */}
            <div className="lg:col-span-3">
              <SolarSystemMap
                planets={planets}
                selectedPlanet={gameState.selectedPlanet}
                onSelectPlanet={handleSelectPlanet}
                turn={gameState.turn}
              />
            </div>

            {/* Side panel */}
            <div className="flex flex-col gap-3">
              {selectedPlanetData ? (
                <PlanetPanel
                  planet={selectedPlanetData}
                  gameState={gameState}
                  onStartMission={handleStartMission}
                  onBuildOutpost={handleBuildOutpost}
                />
              ) : (
                <div className="flex items-center justify-center rounded-lg border border-border bg-card/60 p-8 text-center backdrop-blur-sm">
                  <p className="text-sm text-muted-foreground">Click a planet on the map to inspect it</p>
                </div>
              )}
              <TechTree techs={techs} research={gameState.research} minerals={gameState.minerals} onResearch={handleResearchTech} />
              <MissionLog log={gameState.log} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
