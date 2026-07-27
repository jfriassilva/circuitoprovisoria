import { getLeaderboardData } from "@/lib/google-sheets";
import { AdminScoreForm } from "@/components/AdminScoreForm";
import { AdminPaymentForm } from "@/components/AdminPaymentForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const data = await getLeaderboardData();
  const players = data.map(p => p.nombre).sort();

  return (
    <main className="container max-w-3xl mx-auto px-4 py-16 space-y-8">
      
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-500">
          Panel de Administración
        </h1>
        <p className="text-slate-400">Torneo Provisoria 2026</p>
      </div>

      <Tabs defaultValue="scores" className="w-full max-w-md mx-auto">
        <TabsList className="grid w-full grid-cols-2 bg-slate-900/80 mb-6 border border-slate-800">
          <TabsTrigger value="scores">Cargar Tarjeta</TabsTrigger>
          <TabsTrigger value="payments">Registrar Pago</TabsTrigger>
        </TabsList>
        <TabsContent value="scores">
          <AdminScoreForm players={data} />
        </TabsContent>
        <TabsContent value="payments">
          <AdminPaymentForm players={players} />
        </TabsContent>
      </Tabs>

    </main>
  );
}
