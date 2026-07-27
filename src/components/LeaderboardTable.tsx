"use client";

import { useState } from 'react';
import { Player } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion, Variants } from 'framer-motion';

interface LeaderboardTableProps {
  players: Player[];
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function LeaderboardTable({ players }: LeaderboardTableProps) {
  const months = ["Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const currentMonthIndex = new Date().getMonth() - 6; // 6 is July
  const defaultMonth = currentMonthIndex >= 0 && currentMonthIndex < 6 ? months[currentMonthIndex] : "Julio";
  
  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold tracking-tight">Leaderboard</h2>
          <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-full hidden sm:inline-block">
            Top {players.length}
          </span>
        </div>
        <div className="w-32 sm:w-48">
          <Select value={selectedMonth} onValueChange={(val) => setSelectedMonth(val || "Julio")}>
            <SelectTrigger className="bg-slate-900 border-slate-800 text-slate-300">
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

      <motion.div 
        className="flex flex-col gap-3"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {players.map((player, index) => {
          // Find the data for the globally selected month
          const currentMonthData = player.meses.find(m => m.nombreMes === selectedMonth) || player.meses[0];

        return (
          <motion.div key={index} variants={itemVariants}>
            <Card className="bg-slate-900/50 backdrop-blur border-slate-800">
            <Accordion className="w-full">
              <AccordionItem value={`item-${index}`} className="border-b-0">
                <AccordionTrigger className="hover:no-underline px-4 py-3">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xl font-bold text-emerald-500">
                        {index + 1}
                      </span>
                      <span className="font-semibold text-lg">{player.nombre}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={player.estadoCuotas !== '0/6 Pagado' ? 'default' : 'secondary'} className="hidden sm:inline-flex">
                        {player.estadoCuotas}
                      </Badge>
                      <span className="font-mono text-xl font-bold text-amber-500">
                        {player.totalAcumulado === null 
                          ? 'N/A' 
                          : (player.totalAcumulado === 0 ? 'E' : (player.totalAcumulado > 0 ? `+${player.totalAcumulado}` : player.totalAcumulado))}
                      </span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                    <div className="bg-slate-800/50 p-2 rounded-md text-center">
                      <p className="text-xs text-slate-400">T1</p>
                      <p className="font-mono font-medium">{currentMonthData.t1 || '-'}</p>
                    </div>
                    <div className="bg-slate-800/50 p-2 rounded-md text-center">
                      <p className="text-xs text-slate-400">T2</p>
                      <p className="font-mono font-medium">{currentMonthData.t2 || '-'}</p>
                    </div>
                    <div className="bg-slate-800/50 p-2 rounded-md text-center">
                      <p className="text-xs text-slate-400">T3</p>
                      <p className="font-mono font-medium">{currentMonthData.t3 || '-'}</p>
                    </div>
                    <div className="bg-slate-800/50 p-2 rounded-md text-center">
                      <p className="text-xs text-slate-400">T4</p>
                      <p className="font-mono font-medium">{currentMonthData.t4 || '-'}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-between items-center bg-emerald-500/10 p-3 rounded-md border border-emerald-500/20">
                    <span className="text-sm text-emerald-400">Mejores del Mes: {currentMonthData.mej1 ?? '-'} y {currentMonthData.mej2 ?? '-'}</span>
                    <span className="font-mono font-bold text-emerald-500">
                      Neto: {currentMonthData.total === null 
                        ? 'N/A' 
                        : (currentMonthData.total === 0 ? 'E' : (currentMonthData.total > 0 ? `+${currentMonthData.total}` : currentMonthData.total))}
                    </span>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
          </motion.div>
        );
      })}
      </motion.div>
    </div>
  );
}
