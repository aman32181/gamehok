export interface Tournament {
  id: string;
  name: string;
  organizer: string;
  game: string;
  mode: string;
  entryFee: number;
  prizePool: number;
  participants: { current: number; max: number };
  status: 'Registration Open' | 'Live' | 'Completed' | 'Upcoming';
  imageSeed: number;
  gradientFrom: string;
  gradientTo: string;
  startDate: string;
  format: string;
  tags: string[];
}

export interface Game {
  id: string;
  name: string;
  imageSeed: number;
  color: string;
}

export interface Scrim {
  id: string;
  name: string;
  organizer: string;
  description: string;
  logoChar: string;
  logoBg: string;
  logoImage?: string;
}

export interface Highlight {
  id: string;
  title: string;
  category: string;
  imageSeed: number;
  duration: string;
}

export const user = {
  name: 'Sweta Rani',
  coins: 245,
  gems: 2456,
  avatar: 'SR',
  posts: 12,
  followers: 560,
  likes: 2847,
};

export const tournaments: Tournament[] = [
  {
    id: '1',
    name: 'Crown Conquest',
    organizer: 'GS Esports',
    game: 'BGMI',
    mode: 'Solo',
    entryFee: 0,
    prizePool: 1000,
    participants: { current: 670, max: 800 },
    status: 'Registration Open',
    imageSeed: 20,
    gradientFrom: '#3b0764',
    gradientTo: '#1e1b4b',
    startDate: 'Aug 3rd, 10:00 pm',
    format: 'Single Elimination',
    tags: ['BGMI', 'Solo', 'Entry-Free'],
  },
  {
    id: '2',
    name: 'Crown Conquest',
    organizer: 'GS Esports',
    game: 'BGMI',
    mode: 'Solo',
    entryFee: 0,
    prizePool: 1000,
    participants: { current: 670, max: 800 },
    status: 'Registration Open',
    imageSeed: 22,
    gradientFrom: '#3b0764',
    gradientTo: '#1e1b4b',
    startDate: 'Aug 3rd, 10:00 pm',
    format: 'Single Elimination',
    tags: ['BGMI', 'Solo', 'Entry-Free'],
  },
  {
    id: '3',
    name: 'FireStorm Championship',
    organizer: 'TMR Esports',
    game: 'FREEFIRE',
    mode: 'Squad',
    entryFee: 10,
    prizePool: 5000,
    participants: { current: 234, max: 512 },
    status: 'Registration Open',
    imageSeed: 30,
    gradientFrom: '#7c2d12',
    gradientTo: '#431407',
    startDate: 'Aug 5th, 06:00 pm',
    format: 'Double Elimination',
    tags: ['FREEFIRE', 'Squad', 'Entry-10'],
  },
  {
    id: '4',
    name: 'Valorant Masters',
    organizer: 'VCT Esports',
    game: 'VALORANT',
    mode: 'Squad',
    entryFee: 25,
    prizePool: 10000,
    participants: { current: 480, max: 512 },
    status: 'Registration Open',
    imageSeed: 40,
    gradientFrom: '#7f1d1d',
    gradientTo: '#450a0a',
    startDate: 'Aug 10th, 08:00 pm',
    format: 'Single Elimination',
    tags: ['VALORANT', 'Squad', 'Entry-25'],
  },
];

export const games: Game[] = [
  { id: '1', name: 'VALORANT', imageSeed: 64, color: '#FF4655' },
  { id: '2', name: 'FREEFIRE', imageSeed: 65, color: '#FF6B00' },
  { id: '3', name: 'CALL OF DUTY', imageSeed: 66, color: '#2D7D46' },
  { id: '4', name: 'BGMI', imageSeed: 67, color: '#1D4ED8' },
  { id: '5', name: 'PUBG MOBILE', imageSeed: 68, color: '#D97706' },
];

export const scrims: Scrim[] = [
  {
    id: '1',
    name: 'GS Daily Scrims',
    organizer: 'GS Esports',
    description: 'Play GS daily scrims and sharpen your skills for the bigger events',
    logoChar: 'GS',
    logoBg: '#4C1D95',
    logoImage:'/images/gs.png'
  },
  {
    id: '2',
    name: 'TMR Daily Scrims',
    organizer: 'TMR Esports',
    description: 'Play TMR daily scrims and sharpen your skills for the bigger events',
    logoChar: 'TMR',
    logoBg: '#1C1917',
    logoImage: 'images/tmr.png',
  },
];

export const highlights: Highlight[] = [
  { id: '1', title: 'Call of Duty', category: 'Warzone Season 5 Highlights', imageSeed: 10, duration: '12:45' },
  { id: '2', title: 'BGMI Tournaments', category: 'Crown Conquest Finals', imageSeed: 11, duration: '08:32' },
  { id: '3', title: 'Call of Duty', category: 'Pro League Match Day 3', imageSeed: 12, duration: '15:20' },
  { id: '4', title: 'BGMI Tournaments', category: 'Squad Battle Royale', imageSeed: 13, duration: '09:15' },
  { id: '5', title: 'Call of Duty', category: 'Championship Series', imageSeed: 14, duration: '11:08' },
  { id: '6', title: 'BGMI Tournaments', category: 'Duo Mode Highlights', imageSeed: 15, duration: '07:44' },
];

export const tournamentDetail = {
  id: 'gs-monthly-showdown',
  name: 'GS Monthly Showdown',
  organizer: 'GS Esports',
  game: 'BGMI',
  entryFee: 'Free',
  status: 'Registration Closes in 24h 15m 9m',
  participants: { current: 670, max: 800 },
  mode: 'Solo',
  format: 'Single Elimination',
  startDate: 'Tue 24th Jan 2024, 01:00 PM',
  checkIn: '10 mins before the match starts',
  bannerImageSeed: 50,
  prizePool: {
    total: 2000,
    prizes: [
      { position: '1st Prize', amount: 1000, color: '#FFD700' },
      { position: '2nd Prize', amount: 500, color: '#C0C0C0' },
      { position: '3rd Prize', amount: 200, color: '#CD7F32' },
    ],
  },
  rounds: [
    {
      name: 'Qualifiers (Round 1)',
      format: 'Single Elimination',
      details: 'Top 4 to next round',
      date: '3rd Aug, 10:00 pm',
    },
    {
      name: 'Qualifiers (Round 2)',
      format: 'Single Elimination',
      details: 'Top 4 to next round',
      date: '3rd Aug, 10:00 pm',
    },
    {
      name: 'Qualifiers (Round 3)',
      format: 'Single Elimination',
      details: 'Top 4 to next round',
      date: '3rd Aug, 10:00 pm',
    },
    {
      name: 'Qualifiers (Round 1)',
      format: 'Single Elimination',
      details: 'Top 4 to next round',
      date: '3rd Aug, 10:00 pm',
    },
  ],
  howToJoin: [
    'Have your game open already and on the latest version.',
    'Once the match is configured you will receive an invite in-game to join the lobby.',
    'Join the match and wait for the game to start.',
    'When eliminated return to the match room page to be ready to join the next map in the round.',
  ],
  organiser: {
    name: 'GS ESPORTS',
    email: 'support@gsesports.com',
    logoBg: '#4C1D95',
  },
  lobbies: Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Lobby ${i + 1}`,
    status: 'Yet to be scheduled',
  })),
  moreTournaments: [
    {
      id: 'pubg-1',
      name: 'PUBG Tournament',
      organizer: 'Red Bull',
      game: 'BGMI',
      mode: 'Solo',
      entryFee: 'Free',
      startDate: 'Starts 3rd Aug at 10:00 pm',
      prizePool: 1000,
      participants: { current: 200, max: 500 },
      imageSeed: 55,
    },
    {
      id: 'pubg-2',
      name: 'PUBG Tournament',
      organizer: 'Red Bull',
      game: 'BGMI',
      mode: 'Solo',
      entryFee: 'Free',
      startDate: 'Starts 3rd Aug at 10:00 pm',
      prizePool: 1000,
      participants: { current: 200, max: 500 },
      imageSeed: 56,
    },
  ],
};
