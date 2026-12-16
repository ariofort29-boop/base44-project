import { NextResponse } from 'next/server';
import { one, q } from '@/lib/db';

async function fetchFromApi(apiUrl) {
  if (!apiUrl) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(apiUrl, { signal: controller.signal, cache: 'no-store' });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (!data) return null;
    const players =
      data.players ??
      data.playersOnline ??
      data.players_online ??
      data.online ??
      data.clients ??
      null;
    if (players === null) return null;
    return { players: Number(players) || 0, online: true };
  } catch {
    return null;
  }
}

export async function GET() {
  const status = await one('SELECT * FROM server_status ORDER BY id DESC LIMIT 1');
  const samples = await q('SELECT label, players FROM activity_samples ORDER BY id');

  if (!status) {
    return NextResponse.json({
      connected: false,
      configured: false,
      is_online: false,
      players_online: 0,
      max_players: 0,
      samples,
      checked_at: null,
    });
  }

  const live = await fetchFromApi(status.api_url);

  if (status.api_url && live) {
    await q('UPDATE server_status SET is_online = $1, players_online = $2, checked_at = now() WHERE id = $3', [
      true,
      live.players,
      status.id,
    ]);
    return NextResponse.json({
      connected: true,
      configured: true,
      is_online: true,
      players_online: live.players,
      max_players: status.max_players,
      samples,
      checked_at: new Date().toISOString(),
    });
  }

  return NextResponse.json({
    connected: false,
    configured: Boolean(status.api_url),
    is_online: status.is_online,
    players_online: status.players_online,
    max_players: status.max_players,
    samples,
    checked_at: status.checked_at,
  });
}
