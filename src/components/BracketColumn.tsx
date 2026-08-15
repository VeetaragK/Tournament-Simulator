import MatchCard from "./Matchcard";
import type { Match } from "../types/match";
import type { Team } from "../types/team";

type Props = {
  title: string;
  matches: Match[];
  onSelectWinner?: (matchId: string, winner: Team) => void;
  round?: string;
};

function BracketColumn({
  title,
  matches,
  onSelectWinner,
  round,
}: Props) {
  return (
    <div className={`bracket-column ${round ?? ""}`}>
      <h2>{title}</h2>

      <div className="matches-container">
        {matches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            onSelectWinner={onSelectWinner!}
          />
        ))}
      </div>
    </div>
  );
}

export default BracketColumn;