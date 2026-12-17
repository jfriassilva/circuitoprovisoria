import { BottomNav } from '@/components/BottomNav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, FileText, DollarSign, Gift, Info, Users } from 'lucide-react';

export default function ReglamentoPage() {
  return (
    <main className="container max-w-3xl mx-auto px-4 py-8 pb-24 space-y-8">
      <header className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-500">
          Reglamento
        </h1>
        <p className="text-slate-400">Normas y condiciones del torneo</p>
      </header>

      <div className="space-y-6">
        <Card className="bg-slate-900/50 backdrop-blur border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-400">
              <FileText className="w-5 h-5" /> Reglas Generales
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-300 leading-relaxed text-sm">
            <p>
              Cada jugador puede computar <strong className="text-emerald-500">hasta 4 tarjetas mensuales</strong>, las cuales <strong>deben</strong> ser previamente informadas antes de jugar que la tarjeta de ese día irá para el cómputo de los puntos del circuito.
            </p>
            <p>
              Los días que haya Ronda (martes, jueves y sábados) si la tarjeta fue anunciada como computable, tiene que ser presentada y cargada en el sistema de la aplicación del club.
            </p>
            <p>
              A pedido de muchos, se puede computar la tarjeta jugando días que <strong>NO</strong> haya torneo en el club, pero para que la misma cuente, debe ser una línea de <strong className="text-emerald-500">Mínimo 3 jugadores</strong> inscriptos en el circuito. Salir a jugar 18 hoyos de a 2 personas NO computa. (Miércoles, Viernes y Domingos).
            </p>
            <p className="font-semibold text-emerald-400">
              El mínimo de tarjetas para presentar por jugador es de 2 por mes.
            </p>
            <p className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-md text-amber-300 text-xs sm:text-sm">
              <strong>Nota sobre tarjetas faltantes:</strong> En caso de no presentar las 2 tarjetas mínimas para el mes, se le cargará automáticamente la peor tarjeta computada del circuito correspondiente a ese mes.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 backdrop-blur border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-400">
              <BookOpen className="w-5 h-5" /> Criterios de Desempate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-slate-300 text-sm leading-relaxed">
            <p>Si al final del torneo hay empate en un mismo puesto, el primer criterio de desempate va a ser el score neto de la última tarjeta de la jornada de Diciembre.</p>
            <p>De persistir el empate, el score acumulado de Noviembre, y así sucesivamente <strong>MES A MES</strong> hasta desempatar.</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 backdrop-blur border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-400">
              <DollarSign className="w-5 h-5" /> Cuotas y Formas de Pago
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-300 text-sm leading-relaxed">
            <p>
              Cada mes se debe abonar la suma de <strong className="text-emerald-500">$30.000 ARS</strong> por jugador.
            </p>
            <p>
              Suma que se abonará en CASH (salvo que algún participante sin persecución fiscal ofrezca alguna cuenta para acumular el dinero).
            </p>
            <p>
              Dando una suma total de: <strong className="text-emerald-500">$4.320.000 ARS</strong>, los cuales serán destinados 100% a la compra de los respectivos premios para los ganadores y el saldo restante a la contratación de la música en vivo del asado de fin de año.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 backdrop-blur border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-400">
              <Gift className="w-5 h-5" /> Premios
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-slate-300 text-sm leading-relaxed">
            <p>
              Habrá premios hasta el 5to lugar, con posibilidad de agregar más. Mención especial al premio para el <strong>"Perro"</strong> (último) y <strong>"Perrito"</strong> (penúltimo).
            </p>
            <p className="font-semibold text-emerald-500 mt-2">Premios Tentativos:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Drive, Bolsa, Putter, Pantalones y Chombas.</li>
              <li>Premios especiales para Perro (Último) y Perrito (Penúltimo).</li>
              <li>Posibilidad de hacer sorteos en el asado (condición excluyente estar presente en el evento).</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 backdrop-blur border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-400">
              <Users className="w-5 h-5" /> Asado de Fin de Año
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-300 text-sm leading-relaxed">
            <p>
              El ingreso al asado de cierre es <strong className="text-emerald-500">exclusivo para los 24 jugadores inscriptos</strong> en el torneo. Por regla general, no está permitido asistir con invitados ni acompañantes externos al circuito.
            </p>
            <p className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-md text-amber-300 text-xs sm:text-sm">
              <strong>Excepciones:</strong> En caso de querer invitar a alguien externo, se deberá presentar previamente la propuesta del invitado, la cual se someterá a votación y requerirá <strong>decisión unánime de la HCD</strong> para ser aprobada.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/50 backdrop-blur border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-400">
              <Info className="w-5 h-5" /> Casos Particulares (PD)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-300 text-sm leading-relaxed">
            <p>
              Los casos particulares planteados acerca de los viajes (luna de miel, trabajo, etc) fueron revisados y la solución final es que el mes que se encuentren de viaje computarán la cantidad de tarjetas que puedan. En caso de ser ninguna tarjeta computada, automáticamente pasarán al mes siguiente con el score acumulado anterior.
            </p>
            <p>
              No habrá descalificación, simplemente pierden la chance de seguir bajando su score.
            </p>
          </CardContent>
        </Card>

        <div className="pt-4 text-center text-sm text-slate-500">
          Atte: H.y R.C.O. (Honorable y Respetable Comisión Organizadora).
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
