import { getLeaderboardData } from '@/lib/google-sheets';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import { StatCard } from '@/components/StatCard';
import { BottomNav } from '@/components/BottomNav';
import { Trophy, DollarSign, Dog } from 'lucide-react';

export const revalidate = 60; // ISR cache for 60 seconds

export default async function Home() {
  const players = await getLeaderboardData();

  // Calculate stats
  const activePlayers = players.length;
  // Calculate total paid quotas to compute current prize pool
  let totalPaidQuotas = 0;
  players.forEach(player => {
    player.meses.forEach(mes => {
      if (mes.cuota === 'PAGADO') {
        totalPaidQuotas++;
      }
    });
  });

  const currentPrizePool = totalPaidQuotas * 30000;

  // Calculate Perro del Mes (Highest single card score)
  let worstPlayerName = 'N/A';
  let worstScore = 0;

  players.forEach(player => {
    player.meses.forEach(mes => {
      [mes.t1, mes.t2, mes.t3, mes.t4].forEach(score => {
        if (score && score !== 'DQ') {
          const numScore = parseInt(score as string, 10);
          if (!isNaN(numScore) && numScore > worstScore) {
            worstScore = numScore;
            worstPlayerName = player.nombre;
          }
        }
      });
    });
  });

  return (
    <main className="container max-w-3xl mx-auto px-4 py-8 pb-24 space-y-8">

      <header className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-500">
          Circuito Provisoria 2026
        </h1>
        <p className="text-slate-400">Torneo Anual de Golf</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Pozo Acumulado"
          value={`$${currentPrizePool.toLocaleString('es-AR')}`}
          icon={DollarSign}
          description="Meta: $4.860.000 ARS"
          delay={0.1}
        />
        <StatCard
          title="Líder Actual"
          value={players[0]?.totalAcumulado !== null ? (players[0]?.nombre || 'N/A') : 'N/A'}
          icon={Trophy}
          description={`Score Neto: ${players[0]?.totalAcumulado === null ? 'N/A' : (players[0]?.totalAcumulado === 0 ? 'E' : (players[0]?.totalAcumulado > 0 ? '+' : '') + players[0]?.totalAcumulado)}`}
          delay={0.2}
        />
        <StatCard
          title="Perro Actual"
          value={worstPlayerName}
          icon={Dog}
          description={`Peor Tarjeta: ${worstScore} golpes`}
          delay={0.3}
        />
      </section>

      <section className="mt-12">
        <LeaderboardTable players={players} />
      </section>

      <BottomNav />
    </main>
  );
}
