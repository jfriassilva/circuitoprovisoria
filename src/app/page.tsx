import { getLeaderboardData } from '@/lib/google-sheets';
import { getHandicaps } from '@/lib/handicaps';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import { BottomNav } from '@/components/BottomNav';

export const revalidate = 60; // ISR cache for 60 seconds for page, handicaps cache has its own duration

export default async function Home() {
  const players = await getLeaderboardData();
  const playerHandicaps = await getHandicaps();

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

  return (
    <main className="container max-w-3xl mx-auto px-4 py-8 pb-24 space-y-8">

      <header className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-500">
          Circuito Provisoria 2026
        </h1>
        <p className="text-slate-400">Torneo Anual de Golf</p>
      </header>

      <LeaderboardTable players={players} currentPrizePool={currentPrizePool} playerHandicaps={playerHandicaps} />

      <BottomNav />
    </main>
  );
}
