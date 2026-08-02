import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import { Player, MesData } from '@/types';

// Initialize auth - see https://theoephraim.github.io/node-google-spreadsheet/#/guides/authentication
const serviceAccountAuth = new JWT({
  email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  scopes: [
    'https://www.googleapis.com/auth/spreadsheets.readonly',
  ],
});

export async function getLeaderboardData(): Promise<Player[]> {
  const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID as string, serviceAccountAuth);

  await doc.loadInfo(); // loads document properties and worksheets
  const sheet = doc.sheetsByIndex[0]; // or use `doc.sheetsById[id]` or `doc.sheetsByTitle['title']`
  
  const rows = await sheet.getRows();

  const players: Player[] = rows.map(row => {
    // Array of months mapping from sheet headers
    const mesesInfo = [
      { prefix: 'Julio', nombre: 'Julio' },
      { prefix: 'Agosto', nombre: 'Agosto' },
      { prefix: 'Sept', nombre: 'Septiembre' },
      { prefix: 'Oct', nombre: 'Octubre' },
      { prefix: 'Nov', nombre: 'Noviembre' },
      { prefix: 'Dic', nombre: 'Diciembre' }
    ];

    const meses: MesData[] = mesesInfo.map(mes => {
      const t1 = row.get(`${mes.prefix} T1`) || null;
      const t2 = row.get(`${mes.prefix} T2`) || null;
      const t3 = row.get(`${mes.prefix} T3`) || null;
      const t4 = row.get(`${mes.prefix} T4`) || null;
      const rawScores = [t1, t2, t3, t4]
        .map(s => parseInt(s, 10))
        .filter(s => !isNaN(s));
      
      rawScores.sort((a, b) => a - b);
      
      const mej1Num = rawScores.length > 0 ? rawScores[0] : null;
      const mej2Num = rawScores.length > 1 ? rawScores[1] : null;
      
      const mej1 = mej1Num !== null ? mej1Num.toString() : null;
      const mej2 = mej2Num !== null ? mej2Num.toString() : null;
      
      const PAR_CANCHA = 71;
      const tarjetasJugadas = rawScores.length;
      let total: number | null = null;
      let isParcial = false;

      if (tarjetasJugadas === 1) {
        // Con 1 sola tarjeta presentada en el mes, su neto es el score parcial del mes
        total = mej1Num! - PAR_CANCHA;
        isParcial = true;
      } else if (tarjetasJugadas >= 2) {
        // Con 2 o más tarjetas, se computan ÚNICAMENTE las 2 mejores tarjetas del mes
        total = (mej1Num! - PAR_CANCHA) + (mej2Num! - PAR_CANCHA);
        isParcial = false;
      }

      const cuotaRaw = row.get(`Cuota ${mes.prefix === 'Septiembre' ? 'Sept' : mes.prefix}`);
      // Consider it paid if it says 'PAGADO', 'si', 'Sí', etc.
      const isPaid = cuotaRaw && cuotaRaw.toString().toLowerCase().trim() === 'si' || cuotaRaw === 'PAGADO';
      const cuota = isPaid ? 'PAGADO' : 'PENDIENTE';

      return {
        nombreMes: mes.nombre,
        t1, t2, t3, t4, mej1, mej2, total, cuota,
        isParcial,
        tarjetasJugadas
      };
    });

    // Calculate totalAcumulado dynamically summing all monthly totals (including 1-card partials)
    const validMonths = meses.filter(mes => mes.total !== null && !isNaN(mes.total));
    const totalAcumulado = validMonths.length > 0 
      ? validMonths.reduce((acc, mes) => acc + mes.total!, 0)
      : null;

    const totalTarjetasJugadas = meses.reduce((acc, m) => acc + m.tarjetasJugadas, 0);
    
    // Calculate estadoCuotas dynamically
    const paidCount = meses.filter(m => m.cuota === 'PAGADO').length;
    
    return {
      nombre: row.get('Jugador') || 'Desconocido',
      meses,
      totalAcumulado,
      totalTarjetasJugadas,
      estadoCuotas: `${paidCount}/6 Pagado`
    };
  });

  // Sort by TOTAL ACUMULADO (lowest is better in golf if it's relative to par, but let's assume standard sorting logic where lower is better or higher is better based on standard points. Wait, "Suma total del score neto del circuito". Net score, lower is better. Let's sort ascending.)
  // Actually, wait, the requirements didn't specify the exact sorting direction. For Golf Net Score, usually lower is better. We'll sort ascending.
  players.sort((a, b) => {
    const valA = a.totalAcumulado !== null ? a.totalAcumulado : 9999;
    const valB = b.totalAcumulado !== null ? b.totalAcumulado : 9999;
    return valA - valB;
  });

  return players;
}
