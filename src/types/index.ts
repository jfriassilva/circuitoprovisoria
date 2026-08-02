export interface MesData {
  nombreMes: string;
  t1: string | null;
  t2: string | null;
  t3: string | null;
  t4: string | null;
  mej1: string | null;
  mej2: string | null;
  total: number | null;
  cuota: 'PAGADO' | 'PENDIENTE' | null;
  isParcial: boolean;
  tarjetasJugadas: number;
}

export interface Player {
  nombre: string;
  meses: MesData[];
  totalAcumulado: number | null;
  totalTarjetasJugadas: number;
  estadoCuotas: string; // ej. "1/6 Pagado"
}
