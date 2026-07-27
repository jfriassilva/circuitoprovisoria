"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { Player } from "@/types";

interface AdminScoreFormProps {
  players: Player[];
}

export function AdminScoreForm({ players }: AdminScoreFormProps) {
  const [password, setPassword] = useState("");
  const [jugador, setJugador] = useState("");
  const [mes, setMes] = useState("Julio");
  const [tarjeta, setTarjeta] = useState("T1");
  const [score, setScore] = useState("");
  const [isDQ, setIsDQ] = useState(false);
  const [loading, setLoading] = useState(false);

  const selectedPlayer = players.find(p => p.nombre === jugador);
  
  const mesMap: Record<string, string> = {
    'Julio': 'Julio',
    'Agosto': 'Agosto',
    'Sept': 'Septiembre',
    'Oct': 'Octubre',
    'Nov': 'Noviembre',
    'Dic': 'Diciembre'
  };
  
  // Default to Julio if not found just to not break
  const selectedMonth = selectedPlayer?.meses.find(m => m.nombreMes === mesMap[mes]) || selectedPlayer?.meses.find(m => m.nombreMes === 'Julio');

  const getCardDisplay = (t: 't1' | 't2' | 't3' | 't4') => {
    const val = selectedMonth?.[t];
    return val ? ` (${val})` : '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      toast.error("Debes ingresar la contraseña de administrador");
      return;
    }
    if (!jugador) {
      toast.error("Debes seleccionar un jugador");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/admin/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password,
          jugador,
          mes,
          tarjeta,
          score: parseInt(score, 10),
          isDQ
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ocurrió un error al guardar");
      }

      toast.success(data.message);
      setScore("");
      setIsDQ(false);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-slate-900/50 backdrop-blur border-slate-800">
      <CardHeader>
        <CardTitle className="text-xl text-emerald-500">Carga de Tarjetas</CardTitle>
        <CardDescription>Panel de administración para actualizar resultados.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Contraseña de Admin</Label>
            <Input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-slate-950/50"
            />
          </div>

          <div className="space-y-2">
            <Label>Jugador</Label>
            <Select value={jugador} onValueChange={(val) => setJugador(val || '')}>
              <SelectTrigger className="bg-slate-950/50">
                <SelectValue placeholder="Seleccionar jugador" />
              </SelectTrigger>
              <SelectContent>
                {players.map(p => (
                  <SelectItem key={p.nombre} value={p.nombre}>{p.nombre}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Mes</Label>
              <Select value={mes} onValueChange={(val) => setMes(val || '')}>
                <SelectTrigger className="bg-slate-950/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Julio">Julio</SelectItem>
                  <SelectItem value="Agosto">Agosto</SelectItem>
                  <SelectItem value="Sept">Septiembre</SelectItem>
                  <SelectItem value="Oct">Octubre</SelectItem>
                  <SelectItem value="Nov">Noviembre</SelectItem>
                  <SelectItem value="Dic">Diciembre</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Tarjeta</Label>
              <Select value={tarjeta} onValueChange={(val) => setTarjeta(val || '')}>
                <SelectTrigger className="bg-slate-950/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="T1">T1{getCardDisplay('t1')}</SelectItem>
                  <SelectItem value="T2">T2{getCardDisplay('t2')}</SelectItem>
                  <SelectItem value="T3">T3{getCardDisplay('t3')}</SelectItem>
                  <SelectItem value="T4">T4{getCardDisplay('t4')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Score Neto (Golpes)</Label>
            <Input 
              type="number" 
              placeholder="Ej: 72" 
              value={score}
              onChange={(e) => setScore(e.target.value)}
              disabled={isDQ}
              className="bg-slate-950/50"
            />
          </div>

          <div className="flex items-center space-x-2 pt-2 pb-4">
            <Checkbox 
              id="dq" 
              checked={isDQ} 
              onCheckedChange={(checked) => setIsDQ(checked as boolean)}
            />
            <label
              htmlFor="dq"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-red-400"
            >
              Marcar como Descalificado (DQ)
            </label>
          </div>

          <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Guardar Tarjeta
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
