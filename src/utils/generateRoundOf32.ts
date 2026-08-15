import type { Team } from "../types/team";
import { roundOf32Template } from "../data/roundOf32";

type Group = {
  id: string;
  teams: Team[];
};

export function generateRoundOf32(
  groups: Group[],
  thirdPlacedTeams: Team[]
) {
  const groupMap = Object.fromEntries(
    groups.map(group => [group.id, group])
  );

  function getTeam(slot: string): Team {
    const groupId = slot[0];
    const position = Number(slot[1]);

    return groupMap[groupId].teams[position - 1];
  }

  function getBestThirdTeam(slot: string): Team {
    const allowedGroups = slot.replace("BEST_", "").split("");

    const index = availableThirdPlacedTeams.findIndex(team =>
      allowedGroups.includes(
        groups.find(group =>
          group.teams.some(t => t.name === team.name)
        )!.id
      )
    );

    if (index === -1) {
      throw new Error(`No valid third-place team found for ${slot}`);
    }

    return availableThirdPlacedTeams.splice(index, 1)[0]
  }
    
  const availableThirdPlacedTeams = [...thirdPlacedTeams];

  const matches = roundOf32Template.map(match => ({
    id: match.id,
    home: getTeam(match.home),
    away: match.away.startsWith("BEST")
      ? getBestThirdTeam(match.away)
      : getTeam(match.away),
    winner: null,
  }));

  return matches;
}