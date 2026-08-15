import type { Match } from "../types/match";
import type { Team } from "../types/team";

export function advanceWinner(
  nextRound: Match[],
  matchId: string,
  winner: Team
): Match[] {
  const updatedMatches = [...nextRound];

  // Round of 32 → Round of 16
  if (matchId.startsWith("M")) {
    const matchNumber = Number(matchId.substring(1));
    const r16Index = matchNumber - 73;

    if (r16Index >= 0 && r16Index < 16) {
      const matchIndex = Math.floor(r16Index / 2);

      if (r16Index % 2 === 0) {
        updatedMatches[matchIndex].home = winner;
      } else {
        updatedMatches[matchIndex].away = winner;
      }
    }
  }

  // Round of 16 → Quarterfinals
  if (matchId.startsWith("R16-")) {
    const matchNumber = Number(matchId.substring(4));
    const qfIndex = Math.floor((matchNumber - 1) / 2);

    if ((matchNumber - 1) % 2 === 0) {
      updatedMatches[qfIndex].home = winner;
    } else {
      updatedMatches[qfIndex].away = winner;
    }
  }

  // Quarterfinals → Semifinals
  if (matchId.startsWith("QF-")) {
    const matchNumber = Number(matchId.substring(3));
    const sfIndex = Math.floor((matchNumber - 1) / 2);

    if ((matchNumber - 1) % 2 === 0) {
      updatedMatches[sfIndex].home = winner;
    } else {
      updatedMatches[sfIndex].away = winner;
    }
  }

  // Semifinals → Final
  if (matchId.startsWith("SF-")) {
    const matchNumber = Number(matchId.substring(3));

    if (matchNumber === 1) {
      updatedMatches[0].home = winner;
    } else if (matchNumber === 2) {
      updatedMatches[0].away = winner;
    }
  }

  return updatedMatches;
}