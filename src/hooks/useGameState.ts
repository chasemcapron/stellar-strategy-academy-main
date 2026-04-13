import { useState, useCallback } from 'react';
import { GameState, Question, initialGameState, createInitialGameState, initialPlanets, questions, technologies, randomEvents, Planet, Technology, Difficulty } from '@/data/gameData';

export function useGameState() {
  const [started, setStarted] = useState(false);
  const [gameState, setGameState] = useState<GameState>({ ...initialGameState });
  const [planets, setPlanets] = useState<Planet[]>(initialPlanets.map(p => ({ ...p })));
  const [techs, setTechs] = useState<Technology[]>(technologies.map(t => ({ ...t })));
  const [usedQuestions, setUsedQuestions] = useState<Set<string>>(new Set());

  const addLog = useCallback((msg: string) => {
    setGameState(prev => ({ ...prev, log: [...prev.log.slice(-19), msg] }));
  }, []);

  const getRandomQuestion = useCallback((): Question | null => {
    const available = questions.filter(q => !usedQuestions.has(q.id));
    if (available.length === 0) {
      setUsedQuestions(new Set());
      return questions[Math.floor(Math.random() * questions.length)];
    }
    return available[Math.floor(Math.random() * available.length)];
  }, [usedQuestions]);

  const selectPlanet = useCallback((planetId: string) => {
    setGameState(prev => ({ ...prev, selectedPlanet: planetId }));
  }, []);

  const startMission = useCallback((planetId: string) => {
    const planet = planets.find(p => p.id === planetId);
    if (!planet) return;

    let fuelCost = planet.fuelCost;
    if (gameState.technologies.includes('efficient-engines')) fuelCost = Math.floor(fuelCost * 0.75);
    if (gameState.technologies.includes('warp-drive')) fuelCost = Math.floor(fuelCost * 0.5);

    if (gameState.fuel < fuelCost) {
      addLog(`Not enough fuel for ${planet.name}! Need ${fuelCost}, have ${gameState.fuel}.`);
      return;
    }
    if (gameState.crew < 3) {
      addLog(`Need at least 3 crew for a mission! Have ${gameState.crew}.`);
      return;
    }

    const question = getRandomQuestion();
    if (!question) return;

    setGameState(prev => ({
      ...prev,
      currentPhase: 'quiz',
      missionTarget: planetId,
      currentQuestion: question,
      fuel: prev.fuel - fuelCost,
    }));
    addLog(`Mission launched to ${planet.name}! Fuel spent: ${fuelCost}. Answer correctly to succeed!`);
  }, [planets, gameState, addLog, getRandomQuestion]);

  const answerQuestion = useCallback((answerIndex: number) => {
    const { currentQuestion, missionTarget } = gameState;
    if (!currentQuestion || !missionTarget) return;

    setUsedQuestions(prev => new Set(prev).add(currentQuestion.id));
    const correct = answerIndex === currentQuestion.correctIndex;
    const planet = planets.find(p => p.id === missionTarget);
    if (!planet) return;

    if (correct) {
      let researchGain = Math.floor(planet.researchReward * currentQuestion.rewardMultiplier);
      let mineralGain = Math.floor(planet.mineralReward * currentQuestion.rewardMultiplier);
      if (gameState.technologies.includes('deep-scanners')) researchGain *= 2;
      if (gameState.technologies.includes('mining-drones')) mineralGain *= 2;

      const scoreGain = Math.floor((researchGain + mineralGain) * currentQuestion.rewardMultiplier);

      setPlanets(prev => prev.map(p => p.id === missionTarget ? { ...p, explored: true } : p));
      setGameState(prev => ({
        ...prev,
        research: prev.research + researchGain,
        minerals: prev.minerals + mineralGain,
        score: prev.score + scoreGain,
        exploredPlanets: prev.exploredPlanets.includes(missionTarget) ? prev.exploredPlanets : [...prev.exploredPlanets, missionTarget],
        currentPhase: 'mission-result',
      }));
      addLog(`✅ Correct! ${planet.name} explored. +${researchGain} research, +${mineralGain} minerals.`);
    } else {
      setGameState(prev => ({
        ...prev,
        crew: Math.max(0, prev.crew - 1),
        currentPhase: 'mission-result',
      }));
      addLog(`❌ Wrong answer. Mission to ${planet.name} failed. Lost 1 crew member.`);
    }
  }, [gameState, planets, addLog]);

  const buildOutpost = useCallback((planetId: string) => {
    const planet = planets.find(p => p.id === planetId);
    if (!planet || !planet.explored || planet.outpost) return;
    if (gameState.minerals < 30) {
      addLog('Need 30 minerals to build an outpost!');
      return;
    }
    setPlanets(prev => prev.map(p => p.id === planetId ? { ...p, outpost: true } : p));
    setGameState(prev => ({
      ...prev,
      minerals: prev.minerals - 30,
      outposts: [...prev.outposts, planetId],
      score: prev.score + 50,
    }));
    addLog(`🏗️ Outpost built on ${planet.name}! +50 score.`);
  }, [planets, gameState, addLog]);

  const researchTech = useCallback((techId: string) => {
    const tech = techs.find(t => t.id === techId);
    if (!tech || tech.unlocked) return;
    if (gameState.research < tech.cost.research || gameState.minerals < tech.cost.minerals) {
      addLog(`Not enough resources for ${tech.name}!`);
      return;
    }
    setTechs(prev => prev.map(t => t.id === techId ? { ...t, unlocked: true } : t));
    setGameState(prev => ({
      ...prev,
      research: prev.research - tech.cost.research,
      minerals: prev.minerals - tech.cost.minerals,
      technologies: [...prev.technologies, techId],
      score: prev.score + 75,
    }));
    addLog(`🔬 ${tech.name} researched! ${tech.description}`);
  }, [techs, gameState, addLog]);

  const endTurn = useCallback(() => {
    // Outpost income
    const outpostCount = gameState.outposts.length;
    const fuelIncome = outpostCount * 8;
    const researchIncome = outpostCount * 3;

    // Random event (30% chance)
    let eventMsg = '';
    let extraFuel = 0, extraResearch = 0, extraMinerals = 0, extraCrew = 0;
    if (Math.random() < 0.3) {
      const event = randomEvents[Math.floor(Math.random() * randomEvents.length)];
      eventMsg = `⚡ ${event.text}`;
      switch (event.effect) {
        case 'bonus-research': extraResearch = event.value; break;
        case 'bonus-minerals': extraMinerals = event.value; break;
        case 'bonus-fuel': extraFuel = event.value; break;
        case 'lose-fuel': extraFuel = -event.value; break;
        case 'bonus-crew': extraCrew = event.value; break;
        case 'lose-minerals': extraMinerals = -event.value; break;
      }
    }

    const newTurn = gameState.turn + 1;
    const isGameOver = gameState.crew <= 0 || newTurn > 20;

    setGameState(prev => ({
      ...prev,
      turn: newTurn,
      fuel: Math.max(0, prev.fuel + fuelIncome + extraFuel),
      research: Math.max(0, prev.research + researchIncome + extraResearch),
      minerals: Math.max(0, prev.minerals + extraMinerals),
      crew: Math.max(0, prev.crew + extraCrew),
      currentPhase: 'map',
      selectedPlanet: null,
      currentQuestion: null,
      missionTarget: null,
      gameOver: isGameOver,
    }));
    addLog(`--- Turn ${newTurn} --- Outpost income: +${fuelIncome} fuel, +${researchIncome} research.`);
    if (eventMsg) addLog(eventMsg);
    if (isGameOver) addLog(gameState.crew <= 0 ? '💀 All crew lost. Game over!' : '🏁 20 turns complete! Final score tallied.');
  }, [gameState, addLog]);

  const returnToMap = useCallback(() => {
    setGameState(prev => ({ ...prev, currentPhase: 'map', currentQuestion: null, missionTarget: null }));
  }, []);

  const startGame = useCallback((difficulty: Difficulty) => {
    const state = createInitialGameState(difficulty);
    setGameState({ ...state, log: ['Mission Control: New mission initiated. Good luck, Commander!'] });
    setPlanets(initialPlanets.map(p => ({ ...p })));
    setTechs(technologies.map(t => ({ ...t })));
    setUsedQuestions(new Set());
    setStarted(true);
  }, []);

  const resetGame = useCallback(() => {
    setStarted(false);
  }, []);

  return {
    started, gameState, planets, techs,
    selectPlanet, startMission, answerQuestion, buildOutpost,
    researchTech, endTurn, returnToMap, resetGame, startGame,
  };
}
