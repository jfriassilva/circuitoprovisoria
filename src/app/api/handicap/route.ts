import { NextRequest, NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const matricula = searchParams.get('matricula');

    if (!matricula) {
      return NextResponse.json({ error: 'Matrícula es requerida' }, { status: 400 });
    }

    const params = new URLSearchParams();
    params.append('TxtNroMatricula', matricula);

    const response = await fetch('https://www.vistagolf.com.ar/Handicap/FiltroArg.asp', {
      method: 'POST',
      body: params,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Encontrar el enlace que contiene la matrícula en el href
    const playerLink = $(`a[href*="strValor=${matricula}"]`);
    
    if (playerLink.length === 0) {
      return NextResponse.json({ error: 'Jugador no encontrado' }, { status: 404 });
    }

    const playerName = playerLink.text().trim();
    // El handicap está en el td contiguo, dentro de un span
    const tdHandicap = playerLink.closest('td').next('td');
    const handicapIndex = tdHandicap.find('span').text().trim();
    
    const tdClub = tdHandicap.next('td');
    const club = tdClub.find('span').text().trim();

    return NextResponse.json({
      matricula,
      nombre: playerName,
      handicap: handicapIndex,
      club: club
    });
    
  } catch (error) {
    console.error('Error fetching handicap:', error);
    return NextResponse.json({ error: 'Error al consultar el hándicap' }, { status: 500 });
  }
}
