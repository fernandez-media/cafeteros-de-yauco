export interface Game {
  date: string;
  time: string;
  kickoff?: string;
  opponent: string;
  location: string;
  isHome: boolean;
  score?: string;
  result?: 'W' | 'L';
  phase?: string;
}

export const calendar: Game[] = [
  { date: 'Octubre 23', time: '', opponent: 'Patriotas de Lares', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, score: '0-3', result: 'L' },
  { date: 'Octubre 25', time: '', opponent: 'Plataneros de Corozal', location: 'Carmen Zoraida Figueroa, Corozal', isHome: false, score: '3-2', result: 'W' },
  { date: 'Octubre 30', time: '', opponent: 'Changos de Naranjito', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, score: '3-0', result: 'W' },
  { date: 'Noviembre 1', time: '', opponent: 'Gigantes de Adjuntas', location: 'Coliseo Rafael Llull Pérez, Adjuntas', isHome: false, score: '3-2', result: 'W' },
  { date: 'Noviembre 6', time: '', kickoff: '8:00 PM', opponent: 'Gigantes de Carolina', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, score: '0-3', result: 'L' },
  { date: 'Noviembre 8', time: '', opponent: 'Plataneros de Corozal', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, score: '1-3', result: 'L' },
  { date: 'Noviembre 12', time: '', opponent: 'Patriotas de Lares', location: 'Coliseo Félix "Amiguito" Méndez, Lares', isHome: false, score: '0-3', result: 'L' },
  { date: 'Noviembre 14', time: '', opponent: 'Changos de Naranjito', location: 'Coliseo Gelito Ortega, Naranjito', isHome: false, score: '3-2', result: 'W' },
  { date: 'Noviembre 19', time: '', kickoff: '8:00 PM', opponent: 'Gigantes de Adjuntas', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, score: '3-1', result: 'W' },
  { date: 'Noviembre 21', time: '', opponent: 'Gigantes de Carolina', location: 'Coliseo Guillermo Angulo, Carolina', isHome: false, score: '3-1', result: 'W' },
  { date: 'Noviembre 25', time: '', opponent: 'Patriotas de Lares', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, score: '3-1', result: 'W' },
  { date: 'Noviembre 28', time: '', opponent: 'Plataneros de Corozal', location: 'Carmen Zoraida Figueroa, Corozal', isHome: false, score: '3-1', result: 'W' },
  { date: 'Diciembre 4', time: '', opponent: 'Changos de Naranjito', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, score: '3-1', result: 'W' },
  { date: 'Diciembre 6', time: '', opponent: 'Gigantes de Adjuntas', location: 'Coliseo Rafael Llull Pérez, Adjuntas', isHome: false, score: '3-1', result: 'W' },
  { date: 'Diciembre 8', time: '', opponent: 'Gigantes de Carolina', location: 'Coliseo Guillermo Angulo, Carolina', isHome: false, score: '3-2', result: 'W' },
  { date: 'Diciembre 10', time: '', opponent: 'Changos de Naranjito', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, phase: 'Repechaje', score: '3-0', result: 'W' },
  { date: 'Diciembre 13', time: '', opponent: 'Changos de Naranjito', location: 'Coliseo Gelito Ortega, Naranjito', isHome: false, phase: 'Repechaje', score: '0-3', result: 'L' },
  { date: 'Diciembre 15', time: '8:00 PM', opponent: 'Changos de Naranjito', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, phase: 'Repechaje', score: '3-0', result: 'W' },
  { date: 'Diciembre 20', time: '8:00 PM', opponent: 'Plataneros de Corozal', location: 'Coliseo Carmen Z. Figueroa, Corozal', isHome: false, phase: 'Semifinal', score: '1-3', result: 'L' },
  { date: 'Diciembre 22', time: '8:00 PM', opponent: 'Plataneros de Corozal', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, phase: 'Semifinal', score: '3-1', result: 'W' },
  { date: 'Diciembre 26', time: '8:00 PM', opponent: 'Plataneros de Corozal', location: 'Coliseo Carmen Z. Figueroa, Corozal', isHome: false, phase: 'Semifinal' },
  { date: 'Diciembre 28', time: '8:00 PM', opponent: 'Plataneros de Corozal', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, phase: 'Semifinal' },
  { date: 'Diciembre 30', time: '8:00 PM', opponent: 'Plataneros de Corozal', location: 'Coliseo Carmen Z. Figueroa, Corozal', isHome: false, phase: 'Semifinal' },
  { date: 'Enero 3', time: '7:00 PM', opponent: 'Plataneros de Corozal', location: 'Coliseo Raúl Pipote Oliveras, Yauco', isHome: true, phase: 'Semifinal' },
  { date: 'Enero 7', time: '8:00 PM', opponent: 'Plataneros de Corozal', location: 'Coliseo Carmen Z. Figueroa, Corozal', isHome: false, phase: 'Semifinal' },
];
