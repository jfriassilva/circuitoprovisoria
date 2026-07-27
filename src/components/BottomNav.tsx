"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Trophy, DollarSign, BookOpen } from "lucide-react";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-md border-t border-slate-800 flex items-center justify-around z-50">
      <Link 
        href="/" 
        className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
          pathname === "/" ? "text-emerald-500" : "text-slate-500 hover:text-slate-300"
        }`}
      >
        <Trophy className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-medium uppercase tracking-wider">Ranking</span>
      </Link>
      
      <Link 
        href="/cuotas" 
        className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
          pathname === "/cuotas" ? "text-emerald-500" : "text-slate-500 hover:text-slate-300"
        }`}
      >
        <DollarSign className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-medium uppercase tracking-wider">Cuotas</span>
      </Link>

      <Link 
        href="/reglamento" 
        className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
          pathname === "/reglamento" ? "text-emerald-500" : "text-slate-500 hover:text-slate-300"
        }`}
      >
        <BookOpen className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-medium uppercase tracking-wider">Reglamento</span>
      </Link>
    </nav>
  );
}
