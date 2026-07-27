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
    const { password, jugador, mes, tarjeta, score, isDQ } = await request.json();

    // Basic password protection
    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Contraseña incorrecta' }, { status: 401 });
    }

    if (!jugador || !mes || !tarjeta) {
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

    const columnName = `${mes} ${tarjeta}`;
    const valueToSave = isDQ ? 'DQ' : (score || '');

    // Save the new value
    targetRow.set(columnName, valueToSave);
    await targetRow.save();

    return NextResponse.json({ success: true, message: `Score de ${jugador} guardado correctamente` });

  } catch (error) {
    console.error('Error saving score:', error);
    return NextResponse.json({ error: 'Error interno del servidor al guardar en Google Sheets' }, { status: 500 });
  }
}
