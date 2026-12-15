"use client";

import { useState } from 'react';
import { Player } from '@/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { StatCard } from '@/components/StatCard';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { Info, Calendar, Trophy, DollarSign, Dog, Flame } from 'lucide-react';

interface LeaderboardTableProps {
  players: Player[];
  currentPrizePool: number;
  playerHandicaps: Record<string, string>;
}

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 25 } }
};

const formatScore = (score: number | null) => {
  if (score === null) return 'N/A';
  if (score === 0) return 'E';
  return score > 0 ? `+${score}` : `${score}`;
};

export function LeaderboardTable({ players, currentPrizePool, playerHandicaps }: LeaderboardTableProps) {
  const months = ["Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const currentMonthIndex = new Date().getMonth() - 6; // 6 is July
  const defaultMonth = currentMonthIndex >= 0 && currentMonthIndex < 6 ? months[currentMonthIndex] : "Julio";
  
  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);

  // Sort players by totalAcumulado
  const sortedPlayers = [...players].sort((a, b) => {
    const valA = a.totalAcumulado !== null ? a.totalAcumulado : 9999;
    const valB = b.totalAcumulado !== null ? b.totalAcumulado : 9999;
    return valA - valB;
  });

  // 1. Calculate Perro y Perrito de la Tabla (Último y Penúltimo puesto acumulado)
  const playersWithTotal = sortedPlayers.filter(p => p.totalAcumulado !== null);
  const perroTabla = playersWithTotal.length > 0 ? playersWithTotal[playersWithTotal.length - 1] : null;
  const perritoTabla = playersWithTotal.length > 1 ? playersWithTotal[playersWithTotal.length - 2] : null;

  // 2. Calculate Peor Tarjeta del Mes (> 71) for selected month
  let worstCardPlayerName = 'N/A';
  let worstCardScore = 71;

  players.forEach(player => {
    const mes = player.meses.find(m => m.nombreMes === selectedMonth);
    if (mes) {
      [mes.t1, mes.t2, mes.t3, mes.t4].forEach(score => {
        if (score && score !== 'DQ') {
          const numScore = parseInt(score as string, 10);
          if (!isNaN(numScore) && numScore > worstCardScore) {
            worstCardScore = numScore;
            worstCardPlayerName = player.nombre;
          }
        }
      });
    }
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Stat Cards section reacting dynamically to selectedMonth */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pozo Acumulado"
          value={`$${currentPrizePool.toLocaleString('es-AR')}`}
          icon={DollarSign}
          description="Meta: $4.320.000 ARS"
          delay={0.1}
        />
        <StatCard
          title="Líder Actual"
          value={sortedPlayers[0]?.totalAcumulado !== null ? (sortedPlayers[0]?.nombre || 'N/A') : 'N/A'}
          icon={Trophy}
          description={`Score Neto: ${formatScore(sortedPlayers[0]?.totalAcumulado ?? null)}`}
          delay={0.2}
        />
        <StatCard
          title="Perro y Perrito (Tabla)"
          value={
            perroTabla ? (
              <div className="flex flex-col gap-0.5 text-xs sm:text-sm font-sans font-semibold text-slate-200">
                <div className="truncate">
                  🐶 {perroTabla.nombre}
                </div>
                {perritoTabla && (
                  <div className="truncate text-slate-300">
                    🐾 {perritoTabla.nombre}
                  </div>
                )}
              </div>
            ) : (
              'N/A'
            )
          }
          icon={Dog}
          description={
            perroTabla
              ? `Último (${formatScore(perroTabla.totalAcumulado)})` + (perritoTabla ? ` / Penúltimo (${formatScore(perritoTabla.totalAcumulado)})` : '')
              : 'Sin posiciones'
          }
          delay={0.3}
        />
        <StatCard
          title="Peor Tarjeta del Mes"
          value={worstCardScore > 71 ? worstCardPlayerName : 'N/A'}
          icon={Flame}
          description={worstCardScore > 71 ? `${selectedMonth}: ${worstCardScore} golpes (+${worstCardScore - 71})` : `${selectedMonth}: Sin tarjetas > 71`}
          delay={0.4}
        />
      </section>

      <div className="flex flex-col gap-4">
        <div className="flex flex-row items-center justify-between gap-4 mb-2">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold tracking-tight">Leaderboard</h2>
            <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full">
              Top {players.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-400 hidden sm:inline-block" />
            <div className="w-36 sm:w-44">
              <Select value={selectedMonth} onValueChange={(val) => setSelectedMonth(val || "Julio")}>
                <SelectTrigger className="bg-slate-900 border-slate-800 text-slate-300 text-xs h-9">
                  <SelectValue placeholder="Mes" />
                </SelectTrigger>
                <SelectContent>
                  {months.map(m => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800/80 rounded-lg px-3 py-2 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Mostrando scores de <strong className="text-emerald-400">{selectedMonth}</strong> y Acumulado Total.
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline-block">
            Filtrado: {selectedMonth}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedMonth} // Refreshes animation when month changes!
            className="flex flex-col gap-3"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
          >
            {sortedPlayers.map((player, index) => {
              const currentMonthData = player.meses.find(m => m.nombreMes === selectedMonth) || player.meses[0];

              return (
                <motion.div key={player.nombre} variants={itemVariants}>
                  <Card className="bg-slate-900/50 backdrop-blur border-slate-800 hover:border-slate-700 transition-colors">
                    <Accordion className="w-full">
                      <AccordionItem value={`item-${index}`} className="border-b-0">
                        <AccordionTrigger className="hover:no-underline px-4 py-3">
                          <div className="flex items-center justify-between w-full pr-2 sm:pr-4">
                            <div className="flex items-center gap-3 sm:gap-4">
                              <span className="font-mono text-xl font-bold text-emerald-500 w-6 text-center">
                                {index + 1}
                              </span>
                              <span className="font-semibold text-base sm:text-lg">
                                {player.nombre}
                                {playerHandicaps[player.nombre] && (
                                  <span className="ml-2 text-sm text-slate-400 font-normal">
                                    ({playerHandicaps[player.nombre]})
                                  </span>
                                )}
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-2 sm:gap-4">
                              {/* Monthly Score Badge */}
                              <Badge 
                                variant="outline" 
                                className={`text-xs px-2 py-0.5 font-mono ${
                                  currentMonthData.total === null
                                    ? 'border-slate-800 text-slate-500 bg-slate-900/40'
                                    : currentMonthData.isParcial
                                    ? 'border-sky-500/30 text-sky-400 bg-sky-500/10'
                                    : 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                                }`}
                              >
                                {selectedMonth.slice(0, 3)}: {formatScore(currentMonthData.total)}
                                {currentMonthData.isParcial ? ' (1t)' : ''}
                              </Badge>

                              {/* Total Acumulado */}
                              <div className="flex flex-col items-end">
                                <span className="text-[10px] text-slate-400 font-sans leading-none hidden sm:inline-block">Total</span>
                                <span className="font-mono text-lg sm:text-xl font-bold text-amber-500 leading-tight">
                                  {formatScore(player.totalAcumulado)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                            <div className="bg-slate-800/50 p-2 rounded-md text-center">
                              <p className="text-xs text-slate-400">T1</p>
                              <p className="font-mono font-medium text-slate-200">{currentMonthData.t1 || '-'}</p>
                            </div>
                            <div className="bg-slate-800/50 p-2 rounded-md text-center">
                              <p className="text-xs text-slate-400">T2</p>
                              <p className="font-mono font-medium text-slate-200">{currentMonthData.t2 || '-'}</p>
                            </div>
                            <div className="bg-slate-800/50 p-2 rounded-md text-center">
                              <p className="text-xs text-slate-400">T3</p>
                              <p className="font-mono font-medium text-slate-200">{currentMonthData.t3 || '-'}</p>
                            </div>
                            <div className="bg-slate-800/50 p-2 rounded-md text-center">
                              <p className="text-xs text-slate-400">T4</p>
                              <p className="font-mono font-medium text-slate-200">{currentMonthData.t4 || '-'}</p>
                            </div>
                          </div>
                          
                          {currentMonthData.tarjetasJugadas === 0 ? (
                            <div className="mt-3 flex justify-between items-center bg-slate-800/30 p-3 rounded-md border border-slate-800 text-xs text-slate-400">
                              <span>Sin tarjetas presentadas en {selectedMonth}</span>
                              <span className="font-mono font-semibold text-slate-400">N/A</span>
                            </div>
                          ) : currentMonthData.isParcial ? (
                            <div className="mt-3 flex justify-between items-center bg-sky-500/10 p-3 rounded-md border border-sky-500/20">
                              <span className="text-xs sm:text-sm text-sky-400">
                                Parcial {selectedMonth} (1 tarjeta): Score de {currentMonthData.mej1}
                              </span>
                              <span className="font-mono font-bold text-sky-400 text-sm sm:text-base">
                                Neto Parcial: {formatScore(currentMonthData.total)}
                              </span>
                            </div>
                          ) : (
                            <div className="mt-3 flex justify-between items-center bg-emerald-500/10 p-3 rounded-md border border-emerald-500/20">
                              <span className="text-xs sm:text-sm text-emerald-400">
                                Mejores 2 de {selectedMonth} ({currentMonthData.tarjetasJugadas} jugadas): {currentMonthData.mej1} y {currentMonthData.mej2}
                              </span>
                              <span className="font-mono font-bold text-emerald-500 text-sm sm:text-base">
                                Neto {selectedMonth}: {formatScore(currentMonthData.total)}
                              </span>
                            </div>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
