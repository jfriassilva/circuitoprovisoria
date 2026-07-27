import { NextResponse } from 'next/server';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

const serviceAccountAuth = new JWT({
  email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  scopes: [
    'https://www.googleapis.com/auth/spreadsheets',
  ],
});

export async function POST(request: Request) {
  try {
    const { password, jugador, mes, isPaid } = await request.json();

    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Contraseña incorrecta' }, { status: 401 });
    }

    if (!jugador || !mes) {
      return NextResponse.json({ error: 'Faltan datos obligatorios' }, { status: 400 });
    }

    const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID as string, serviceAccountAuth);
    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0];
    
    const rows = await sheet.getRows();
    const targetRow = rows.find(row => row.get('Jugador') === jugador);

    if (!targetRow) {
      return NextResponse.json({ error: 'Jugador no encontrado en la base de datos' }, { status: 404 });
    }

    // El nombre de la columna para la cuota es "Cuota Julio", "Cuota Agosto", etc. 
    // Excepto septiembre que es "Cuota Sept" (basado en google-sheets.ts logic)
    const columnName = `Cuota ${mes === 'Septiembre' ? 'Sept' : mes}`;
    const valueToSave = isPaid ? 'si' : '';

    targetRow.set(columnName, valueToSave);
    await targetRow.save();

    return NextResponse.json({ success: true, message: `Pago de ${jugador} actualizado a ${isPaid ? 'PAGADO' : 'PENDIENTE'}` });

  } catch (error) {
    console.error('Error saving payment:', error);
    return NextResponse.json({ error: 'Error interno al guardar el pago' }, { status: 500 });
  }
}
