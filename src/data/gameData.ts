export interface Planet {
  id: string;
  name: string;
  description: string;
  distance: number; // from sun, arbitrary units
  size: number; // display size
  color: string;
  fuelCost: number;
  researchReward: number;
  mineralReward: number;
  explored: boolean;
  outpost: boolean;
  fact: string;
  orbitSpeed: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  rewardMultiplier: number;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameState {
  fuel: number;
  research: number;
  minerals: number;
  crew: number;
  turn: number;
  score: number;
  exploredPlanets: string[];
  outposts: string[];
  technologies: string[];
  currentPhase: 'map' | 'quiz' | 'event' | 'mission-result';
  selectedPlanet: string | null;
  currentQuestion: Question | null;
  missionTarget: string | null;
  gameOver: boolean;
  difficulty: Difficulty;
  log: string[];
}

export const difficultySettings: Record<Difficulty, { fuel: number; crew: number; minerals: number; research: number }> = {
  easy: { fuel: 150, crew: 12, minerals: 60, research: 40 },
  medium: { fuel: 100, crew: 8, minerals: 30, research: 20 },
  hard: { fuel: 70, crew: 5, minerals: 15, research: 10 },
};

export const initialPlanets: Planet[] = [
  {
    id: 'mercury', name: 'Mercury', description: 'The smallest planet and closest to the Sun.',
    distance: 60, size: 14, color: '#b5b5b5', fuelCost: 15, researchReward: 20, mineralReward: 15,
    explored: false, outpost: false, orbitSpeed: 4,
    fact: 'Mercury has no atmosphere and temperatures swing from -180°C to 430°C.',
  },
  {
    id: 'venus', name: 'Venus', description: 'Earth\'s "twin" with a toxic atmosphere.',
    distance: 90, size: 20, color: '#e8cda0', fuelCost: 20, researchReward: 25, mineralReward: 10,
    explored: false, outpost: false, orbitSpeed: 6,
    fact: 'Venus rotates backwards compared to most planets — the Sun rises in the west.',
  },
  {
    id: 'earth', name: 'Earth', description: 'Home base. The blue marble.',
    distance: 120, size: 22, color: '#4a90d9', fuelCost: 0, researchReward: 0, mineralReward: 0,
    explored: true, outpost: true, orbitSpeed: 8,
    fact: 'Earth is the only planet known to support life.',
  },
  {
    id: 'mars', name: 'Mars', description: 'The Red Planet — a prime colonization target.',
    distance: 155, size: 18, color: '#c1440e', fuelCost: 25, researchReward: 30, mineralReward: 25,
    explored: false, outpost: false, orbitSpeed: 10,
    fact: 'Mars has the tallest volcano in the solar system: Olympus Mons at 21.9 km high.',
  },
  {
    id: 'jupiter', name: 'Jupiter', description: 'The gas giant king.',
    distance: 210, size: 40, color: '#c88b3a', fuelCost: 40, researchReward: 50, mineralReward: 5,
    explored: false, outpost: false, orbitSpeed: 14,
    fact: 'Jupiter\'s Great Red Spot is a storm larger than Earth that has raged for over 300 years.',
  },
  {
    id: 'saturn', name: 'Saturn', description: 'The ringed wonder of the solar system.',
    distance: 270, size: 36, color: '#e0c068', fuelCost: 50, researchReward: 45, mineralReward: 10,
    explored: false, outpost: false, orbitSpeed: 18,
    fact: 'Saturn\'s density is so low it would float in water if you had a big enough bathtub.',
  },
  {
    id: 'uranus', name: 'Uranus', description: 'The ice giant tilted on its side.',
    distance: 320, size: 28, color: '#7ec8e3', fuelCost: 60, researchReward: 55, mineralReward: 20,
    explored: false, outpost: false, orbitSpeed: 24,
    fact: 'Uranus rotates on its side with an axial tilt of 98°, likely from an ancient collision.',
  },
  {
    id: 'neptune', name: 'Neptune', description: 'The windiest planet in the solar system.',
    distance: 370, size: 26, color: '#3f54ba', fuelCost: 70, researchReward: 60, mineralReward: 25,
    explored: false, outpost: false, orbitSpeed: 30,
    fact: 'Neptune\'s winds can reach speeds of 2,100 km/h — the fastest in the solar system.',
  },
];

export const questions: Question[] = [
  {
    id: 'q1', question: 'What is the primary composition of the Sun?',
    options: ['Iron and nickel', 'Hydrogen and helium', 'Carbon and oxygen', 'Nitrogen and argon'],
    correctIndex: 1, explanation: 'The Sun is about 73% hydrogen and 25% helium by mass, generating energy through nuclear fusion.',
    difficulty: 'easy', category: 'Stars', rewardMultiplier: 1,
  },
  {
    id: 'q2', question: 'What causes the phases of the Moon?',
    options: ['Earth\'s shadow on the Moon', 'The Moon\'s rotation speed', 'The relative positions of the Sun, Earth, and Moon', 'Solar flares'],
    correctIndex: 2, explanation: 'Lunar phases occur because we see different portions of the Moon\'s sunlit side as it orbits Earth.',
    difficulty: 'easy', category: 'Moon', rewardMultiplier: 1,
  },
  {
    id: 'q3', question: 'Which planet has the strongest magnetic field?',
    options: ['Earth', 'Saturn', 'Jupiter', 'Neptune'],
    correctIndex: 2, explanation: 'Jupiter\'s magnetic field is about 20,000 times stronger than Earth\'s, generated by metallic hydrogen in its interior.',
    difficulty: 'medium', category: 'Planets', rewardMultiplier: 1.5,
  },
  {
    id: 'q4', question: 'What is a light-year a measure of?',
    options: ['Time', 'Brightness', 'Distance', 'Speed'],
    correctIndex: 2, explanation: 'A light-year is the distance light travels in one year — about 9.46 trillion kilometers.',
    difficulty: 'easy', category: 'Fundamentals', rewardMultiplier: 1,
  },
  {
    id: 'q5', question: 'What is the Kuiper Belt?',
    options: ['A ring around Saturn', 'An asteroid belt between Mars and Jupiter', 'A region of icy bodies beyond Neptune', 'A radiation zone around Earth'],
    correctIndex: 2, explanation: 'The Kuiper Belt is a vast region beyond Neptune filled with icy bodies, including dwarf planet Pluto.',
    difficulty: 'medium', category: 'Solar System', rewardMultiplier: 1.5,
  },
  {
    id: 'q6', question: 'What type of star is our Sun classified as?',
    options: ['Red dwarf', 'Blue giant', 'Yellow dwarf (G-type)', 'White dwarf'],
    correctIndex: 2, explanation: 'Our Sun is a G-type main-sequence star (G2V), commonly called a yellow dwarf.',
    difficulty: 'medium', category: 'Stars', rewardMultiplier: 1.5,
  },
  {
    id: 'q7', question: 'What is the Chandrasekhar limit?',
    options: ['Maximum mass of a white dwarf (~1.4 solar masses)', 'Maximum speed in space', 'Minimum temperature of a star', 'Maximum size of a black hole'],
    correctIndex: 0, explanation: 'The Chandrasekhar limit (~1.4 solar masses) is the maximum mass a white dwarf can have before collapsing into a neutron star.',
    difficulty: 'hard', category: 'Stellar Physics', rewardMultiplier: 2,
  },
  {
    id: 'q8', question: 'What phenomenon causes a star to appear to "twinkle"?',
    options: ['The star pulsating', 'Atmospheric refraction', 'Light speed variation', 'Gravitational lensing'],
    correctIndex: 1, explanation: 'Stars twinkle because their light passes through Earth\'s turbulent atmosphere, causing refraction.',
    difficulty: 'easy', category: 'Observation', rewardMultiplier: 1,
  },
  {
    id: 'q9', question: 'What is the escape velocity from Earth\'s surface?',
    options: ['5.2 km/s', '11.2 km/s', '25.0 km/s', '7.9 km/s'],
    correctIndex: 1, explanation: 'Earth\'s escape velocity is about 11.2 km/s (40,320 km/h) — the minimum speed to leave Earth\'s gravity without further propulsion.',
    difficulty: 'hard', category: 'Physics', rewardMultiplier: 2,
  },
  {
    id: 'q10', question: 'Which moon in our solar system is most likely to harbor life?',
    options: ['Ganymede', 'Titan', 'Europa', 'Phobos'],
    correctIndex: 2, explanation: 'Europa, a moon of Jupiter, has a subsurface ocean beneath its icy crust, making it a top candidate for extraterrestrial life.',
    difficulty: 'medium', category: 'Astrobiology', rewardMultiplier: 1.5,
  },
  {
    id: 'q11', question: 'What causes a solar eclipse?',
    options: ['Earth passing between Sun and Moon', 'Moon passing between Sun and Earth', 'Sun dimming temporarily', 'Planetary alignment'],
    correctIndex: 1, explanation: 'A solar eclipse occurs when the Moon passes directly between the Sun and Earth, casting a shadow on Earth.',
    difficulty: 'easy', category: 'Eclipses', rewardMultiplier: 1,
  },
  {
    id: 'q12', question: 'What is the approximate age of the universe?',
    options: ['4.6 billion years', '10 billion years', '13.8 billion years', '20 billion years'],
    correctIndex: 2, explanation: 'The universe is approximately 13.8 billion years old, determined from cosmic microwave background radiation.',
    difficulty: 'medium', category: 'Cosmology', rewardMultiplier: 1.5,
  },
  {
    id: 'q13', question: 'What keeps planets in orbit around the Sun?',
    options: ['Magnetic force', 'Centrifugal force', 'Gravitational force', 'Nuclear force'],
    correctIndex: 2, explanation: 'Gravity — specifically the Sun\'s immense gravitational pull — keeps all planets in their orbits.',
    difficulty: 'easy', category: 'Physics', rewardMultiplier: 1,
  },
  {
    id: 'q14', question: 'What is a neutron star?',
    options: ['A star made of neutrons after supernova collapse', 'A type of dark matter', 'A newborn star', 'A star with no gravity'],
    correctIndex: 0, explanation: 'A neutron star is the ultra-dense remnant of a massive star after a supernova, composed almost entirely of neutrons.',
    difficulty: 'hard', category: 'Stellar Physics', rewardMultiplier: 2,
  },
  {
    id: 'q15', question: 'How long does sunlight take to reach Earth?',
    options: ['About 1 minute', 'About 8 minutes', 'About 30 minutes', 'About 1 hour'],
    correctIndex: 1, explanation: 'Light from the Sun takes approximately 8 minutes and 20 seconds to reach Earth, traveling at ~300,000 km/s.',
    difficulty: 'easy', category: 'Fundamentals', rewardMultiplier: 1,
  },
  {
    id: 'q16', question: 'What is dark energy?',
    options: ['Energy from black holes', 'The force accelerating the universe\'s expansion', 'Energy in deep space', 'Solar wind energy'],
    correctIndex: 1, explanation: 'Dark energy is the mysterious force causing the universe\'s expansion to accelerate, making up ~68% of the universe.',
    difficulty: 'hard', category: 'Cosmology', rewardMultiplier: 2,
  },
];

export interface Technology {
  id: string;
  name: string;
  description: string;
  cost: { research: number; minerals: number };
  effect: string;
  unlocked: boolean;
}

export const technologies: Technology[] = [
  { id: 'efficient-engines', name: 'Efficient Engines', description: 'Reduce fuel costs by 25%', cost: { research: 40, minerals: 20 }, effect: 'fuel-reduction', unlocked: false },
  { id: 'deep-scanners', name: 'Deep Scanners', description: 'Double research rewards from exploration', cost: { research: 60, minerals: 30 }, effect: 'research-boost', unlocked: false },
  { id: 'mining-drones', name: 'Mining Drones', description: 'Double mineral rewards from exploration', cost: { research: 50, minerals: 40 }, effect: 'mineral-boost', unlocked: false },
  { id: 'cryo-pods', name: 'Cryo Pods', description: 'Reduce crew requirements for missions', cost: { research: 70, minerals: 50 }, effect: 'crew-efficiency', unlocked: false },
  { id: 'warp-drive', name: 'Warp Drive', description: 'Halve all fuel costs', cost: { research: 100, minerals: 80 }, effect: 'warp', unlocked: false },
];

export const randomEvents = [
  { text: 'Solar flare detected! All outposts generate +10 research this turn.', effect: 'bonus-research', value: 10 },
  { text: 'Asteroid mining opportunity! Gain +15 minerals.', effect: 'bonus-minerals', value: 15 },
  { text: 'Supply ship arrived! Gain +20 fuel.', effect: 'bonus-fuel', value: 20 },
  { text: 'Cosmic radiation spike! Lose 10 fuel to shield systems.', effect: 'lose-fuel', value: 10 },
  { text: 'New crew recruits available! Gain +2 crew members.', effect: 'bonus-crew', value: 2 },
  { text: 'Equipment malfunction! Spend 15 minerals on repairs.', effect: 'lose-minerals', value: 15 },
];

export const createInitialGameState = (difficulty: Difficulty): GameState => {
  const settings = difficultySettings[difficulty];
  return {
    fuel: settings.fuel,
    research: settings.research,
    minerals: settings.minerals,
    crew: settings.crew,
    turn: 1,
    score: 0,
    exploredPlanets: ['earth'],
    outposts: ['earth'],
    technologies: [],
    currentPhase: 'map',
    selectedPlanet: null,
    currentQuestion: null,
    missionTarget: null,
    gameOver: false,
    difficulty,
    log: ['Mission Control: Welcome, Commander. Earth base is operational. Explore the solar system!'],
  };
};

export const initialGameState: GameState = createInitialGameState('medium');
