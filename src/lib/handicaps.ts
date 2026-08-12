import * as cheerio from 'cheerio';
import { unstable_cache } from 'next/cache';

const playersConfig = [
  { name: 'Agustin Macome', matricula: '177302' },
  { name: 'Agustin Paliza', matricula: '190077' },
  { name: 'Alejandro Buteler', matricula: '171728' },
  { name: 'Bautista Teran', matricula: '167319' },
  { name: 'Damian Paz Posse', matricula: '174771' },
  { name: 'Diego Galvez', matricula: '156662' },
  { name: 'Evaristo Pereyra', matricula: '171133' },
  { name: 'Felipe Galvez', matricula: '172315' },
  { name: 'Franco Gentile', matricula: '116726' },
  { name: 'Gustavo Aguilar Rico', matricula: '169192' },
  { name: 'Ignacio Colombres G', matricula: '116804' },
  { name: 'Ignacio Jose Torres C', matricula: '170919' },
  { name: 'Jeronimo Frias Silva', matricula: '143073' },
  { name: 'Joaquin Garzon', matricula: '168907' },
  { name: 'Joaquin Nougues', matricula: '168921' },
  { name: 'Luis Maria Zerda', matricula: '117313' },
  { name: 'Martin Carletto', matricula: '168638' },
  { name: 'Martin Predovic', matricula: '113512' },
  { name: 'Matias Calliera', matricula: '123800' },
  { name: 'Matias Garcia Hamilton', matricula: '117289' },
  { name: 'Matias Ruiz', matricula: '186805' },
  { name: 'Nicolas Brandenburg', matricula: '171817' },
  { name: 'Nicolas Roda', matricula: '180806' },
  { name: 'Santiago Nougues', matricula: '167243' }
];

async function fetchHandicap(matricula: string): Promise<string> {
  const params = new URLSearchParams();
  params.append('TxtNroMatricula', matricula);
  
  try {
    const res = await fetch('https://www.vistagolf.com.ar/Handicap/FiltroArg.asp', {
      method: 'POST',
      body: params,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      // Important to not let fetch cache POST requests aggressively on its own in some nextjs versions
      cache: 'no-store'
    });
    
    if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
    
    const html = await res.text();
    const $ = cheerio.load(html);
    
    const playerLink = $(`a[href*="strValor=${matricula}"]`);
    if (playerLink.length === 0) return 'N/A'; // Si no existe el jugador, sí devolvemos N/A
    
    const tdHandicap = playerLink.closest('td').next('td');
    return tdHandicap.find('span').text().trim();
  } catch (e) {
    console.error(`Error fetching handicap for ${matricula}:`, e);
    throw e; // Lanzamos el error para que Next.js no cachee un resultado fallido
  }
}

export const getHandicaps = unstable_cache(
  async () => {
    const results = await Promise.all(
      playersConfig.map(async (p) => {
        const handicap = await fetchHandicap(p.matricula);
        return { name: p.name, handicap };
      })
    );

    const handicapMap: Record<string, string> = {};
    for (const r of results) {
      handicapMap[r.name] = r.handicap;
    }

    return handicapMap;
  },
  ['player-handicaps'], // cache key
  {
    revalidate: 86400, // Revalidate every 24 hours (86400 seconds)
    tags: ['handicaps']
  }
);
