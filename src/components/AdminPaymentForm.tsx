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

interface AdminPaymentFormProps {
  players: string[];
}

export function AdminPaymentForm({ players }: AdminPaymentFormProps) {
  const [password, setPassword] = useState("");
  const [jugador, setJugador] = useState("");
  const [mes, setMes] = useState("Julio");
  const [isPaid, setIsPaid] = useState(true);
  const [loading, setLoading] = useState(false);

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
      const response = await fetch("/api/admin/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password,
          jugador,
          mes,
          isPaid
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ocurrió un error al guardar");
      }

      toast.success(data.message);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-slate-900/50 backdrop-blur border-slate-800">
      <CardHeader>
        <CardTitle className="text-xl text-emerald-500">Carga de Pagos</CardTitle>
        <CardDescription>Registrar el pago de cuota mensual.</CardDescription>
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
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Mes de la Cuota</Label>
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

          <div className="flex items-center space-x-2 pt-2 pb-4">
            <Checkbox 
              id="isPaid" 
              checked={isPaid} 
              onCheckedChange={(checked) => setIsPaid(checked as boolean)}
            />
            <label
              htmlFor="isPaid"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-emerald-400"
            >
              Marcar como Pagado
            </label>
          </div>

          <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Registrar Pago
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
