import type { APIRoute } from 'astro';
import {
  DUET_EXCHANGES,
  PANDA_SOLO_THOUGHTS,
  ROBOT_THOUGHTS,
} from '../../data/robot-mind';

export const prerender = true;

export const GET: APIRoute = async () => {
  const payload = {
    protocol: 'plantacerium-cabin-voices/v1',
    summary: {
      robotCount: ROBOT_THOUGHTS.length,
      pandaCount: PANDA_SOLO_THOUGHTS.length,
      parity: ROBOT_THOUGHTS.length === PANDA_SOLO_THOUGHTS.length,
      duetCount: DUET_EXCHANGES.length,
      totalEntries:
        ROBOT_THOUGHTS.length + PANDA_SOLO_THOUGHTS.length + DUET_EXCHANGES.length,
      totalSpokenLinesPerCharacter:
        ROBOT_THOUGHTS.length + DUET_EXCHANGES.length,
    },
    robotThoughts: ROBOT_THOUGHTS,
    pandaThoughts: PANDA_SOLO_THOUGHTS,
    duetExchanges: DUET_EXCHANGES,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
