import { getLeaderboardData } from '@/lib/google-sheets';
import { BottomNav } from '@/components/BottomNav';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';

export const revalidate = 60; // ISR cache for 60 seconds

export default async function CuotasPage() {
  // Sort players alphabetically for the quotas page
  const data = await getLeaderboardData();
  const players = [...data].sort((a, b) => a.nombre.localeCompare(b.nombre));

  return (
    <main className="container max-w-4xl mx-auto px-4 py-8 pb-24 space-y-8">
      
      <header className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-500">
          Estado de Cuotas
        </h1>
        <p className="text-slate-400">Control de pagos mensuales 2026</p>
      </header>

      <div className="bg-slate-900/50 backdrop-blur rounded-xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-950/50">
              <TableRow>
                <TableHead className="w-[200px] text-slate-300 font-semibold sticky left-0 bg-slate-950">Jugador</TableHead>
                <TableHead className="text-center text-slate-300">Jul</TableHead>
                <TableHead className="text-center text-slate-300">Ago</TableHead>
                <TableHead className="text-center text-slate-300">Sep</TableHead>
                <TableHead className="text-center text-slate-300">Oct</TableHead>
                <TableHead className="text-center text-slate-300">Nov</TableHead>
                <TableHead className="text-center text-slate-300">Dic</TableHead>
                <TableHead className="text-center text-slate-300">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {players.map((player) => (
                <TableRow key={player.nombre} className="hover:bg-slate-800/50">
                  <TableCell className="font-medium sticky left-0 bg-slate-900/90 border-r border-slate-800/50">
                    {player.nombre}
                  </TableCell>
                  
                  {player.meses.map((mes) => {
                    const isPaid = mes.cuota === 'PAGADO';
                    return (
                      <TableCell key={mes.nombreMes} className="text-center">
                        {isPaid ? (
                          <div className="flex justify-center">
                            <div className="bg-emerald-500/20 p-1 rounded-md">
                              <Check className="h-4 w-4 text-emerald-500" />
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-center">
                            <div className="bg-slate-800/50 p-1 rounded-md">
                              <X className="h-4 w-4 text-slate-600" />
                            </div>
                          </div>
                        )}
                      </TableCell>
                    );
                  })}
                  
                  <TableCell className="text-center">
                    <Badge variant={player.estadoCuotas !== '0/6 Pagado' ? 'default' : 'secondary'}>
                      {player.estadoCuotas.split(' ')[0]}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
