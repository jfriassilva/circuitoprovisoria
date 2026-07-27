import { NextResponse } from 'next/server';
import { getLeaderboardData } from '@/lib/google-sheets';

export const revalidate = 60; // Revalida cada 60 segundos

export async function GET() {
  try {
    const players = await getLeaderboardData();
    return NextResponse.json(players);
  } catch (error) {
    console.error('Error fetching leaderboard data:', error);
    return NextResponse.json({ error: 'Failed to fetch leaderboard data' }, { status: 500 });
  }
}
